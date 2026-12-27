import * as PortOne from "@portone/browser-sdk/v2";
import axios from "axios";
import { v4 as uuidv4 } from "uuid";

import {
  FeedAdultOnly403ResponseErrorCode,
  VerifyIdentity409ResponseErrorCode,
  VerifyIdentity422ResponseErrorCode,
} from "@/api/generated/model";

import { CONFIG } from "@/config";

const PENDING_KEY = "identity_verification_pending";

export const IDENTITY_VERIFICATION_CALLBACK_PATH = "/identity-verification";

export const KAKAO_UNSUPPORTED_DESCRIPTION =
  "카카오 인증은 사용할 수 없어요. 다른 인증 수단을 선택해주세요.";

interface PendingVerification {
  identityVerificationId: string;
  returnTo: string;
}

const ERROR_DESCRIPTIONS: Record<string, string> = {
  [VerifyIdentity409ResponseErrorCode.CI_TAKEN]: "이미 다른 계정에서 본인 인증한 정보예요.",
  [VerifyIdentity409ResponseErrorCode.CI_MISMATCH]:
    "처음 인증한 사람의 정보로만 다시 인증할 수 있어요.",
  [VerifyIdentity422ResponseErrorCode.CI_NOT_PROVIDED]: KAKAO_UNSUPPORTED_DESCRIPTION,
};

const DEFAULT_ERROR_DESCRIPTION = "인증 과정 중 오류가 발생했어요. 다시 시도해주세요.";

function getErrorCode(error: unknown): string | undefined {
  return axios.isAxiosError<{ errorCode?: string }>(error)
    ? error.response?.data?.errorCode
    : undefined;
}

export function getVerificationErrorDescription(error: unknown): string {
  return ERROR_DESCRIPTIONS[getErrorCode(error) ?? ""] ?? DEFAULT_ERROR_DESCRIPTION;
}

export function isAdultVerificationRequired(error: unknown): boolean {
  return getErrorCode(error) === FeedAdultOnly403ResponseErrorCode.ADULT_VERIFICATION_REQUIRED;
}

export function leavesPageToVerify(): boolean {
  const { userAgent, maxTouchPoints } = window.navigator;
  const isIpadAsMac = userAgent.includes("Macintosh") && maxTouchPoints > 1;
  return isIpadAsMac || /Android|iPhone|iPad|iPod|Mobile|Tablet/.test(userAgent);
}

export function takePendingVerification(): PendingVerification | null {
  const stored = sessionStorage.getItem(PENDING_KEY);
  sessionStorage.removeItem(PENDING_KEY);
  return stored ? (JSON.parse(stored) as PendingVerification) : null;
}

function watchForStayOnPage(onStayedOnPage: () => void) {
  const controller = new AbortController();
  const { signal } = controller;
  const { navigation } = window;
  const notifyOnce = () => {
    controller.abort();
    onStayedOnPage();
  };

  navigation?.addEventListener(
    "navigate",
    ({ destination }) => {
      if (destination.sameDocument) return;
      navigation.addEventListener("navigateerror", notifyOnce, { signal });
    },
    { signal },
  );
  window.addEventListener(
    "pageshow",
    (event) => {
      if (event.persisted) notifyOnce();
    },
    { signal },
  );

  return () => controller.abort();
}

export async function requestIdentityVerification(
  returnTo: string,
  onStayedOnPage: () => void,
): Promise<string | null> {
  const identityVerificationId = `identity-verification-${uuidv4()}`;
  const pending: PendingVerification = { identityVerificationId, returnTo };
  sessionStorage.setItem(PENDING_KEY, JSON.stringify(pending));

  const stopWatching = watchForStayOnPage(onStayedOnPage);
  const response = await PortOne.requestIdentityVerification({
    storeId: CONFIG.PORTONE.STORE_ID,
    channelKey: CONFIG.PORTONE.CHANNEL_KEY,
    identityVerificationId,
    redirectUrl: `${window.location.origin}${IDENTITY_VERIFICATION_CALLBACK_PATH}`,
    bypass: { inicisUnified: { flgFixedUser: "N" } },
  }).finally(stopWatching);
  if (!response) return null;

  sessionStorage.removeItem(PENDING_KEY);
  if (response.code !== undefined) throw new Error(response.message ?? response.code);
  return identityVerificationId;
}
