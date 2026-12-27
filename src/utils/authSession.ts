import axios from "axios";
import type { QueryClient } from "@tanstack/react-query";
import type { MyProfileResponse } from "@/api/generated/model";

import postLogout from "@/api/auth/postLogout";
import { MY_INFO_QUERY_KEY } from "@/api/users/getMe";

import axiosInstance, { baseUrl, canUseCookieAuth } from "@/constants/baseurl";

import { useAuthStore } from "@/states/authStore";
import { useChatStore } from "@/states/chatStore";

/** 쿠키 인증으로 바꾸기 전에 localStorage에 저장하던 값 */
const LEGACY_KEYS = ["access_token", "refresh_token", "user_id"];
const MIGRATION_LOCK = "grimity-auth-migration";

// 응답이 오지 않으면 isAuthReady가 켜지지 않아 화면이 로더에 머문다. 기다리는 시간을 정해 둔다.
const ME_TIMEOUT = 10_000;
// 서버가 토큰을 바꾼 뒤에 끊으면 그 로그인을 잃으므로 넉넉하게 둔다.
const MIGRATION_TIMEOUT = 15_000;

function readLegacyRefreshToken(): string | null {
  try {
    return localStorage.getItem("refresh_token");
  } catch {
    return null;
  }
}

export function clearLegacyTokens() {
  try {
    LEGACY_KEYS.forEach((key) => localStorage.removeItem(key));
  } catch {
    // 저장소를 쓸 수 없는 브라우저에는 지울 값도 없다.
  }
}

/**
 * 예전 방식으로 로그인해 둔 사용자의 refreshToken을 쿠키로 한 번 바꾼다.
 * 헤더에 refreshToken을 실어 갱신을 요청하면 서버가 쿠키를 심는다.
 * @returns 쿠키가 생겼을 수 있어 `/me`를 다시 확인해야 하면 true
 */
async function migrateLegacyTokens(): Promise<boolean> {
  const migrate = async () => {
    const refreshToken = readLegacyRefreshToken();
    // 다른 탭이 먼저 옮겼다.
    if (!refreshToken) return true;

    try {
      await axios.get(`${baseUrl}/auth/refresh`, {
        headers: { Authorization: `Bearer ${refreshToken}` },
        withCredentials: true,
        timeout: MIGRATION_TIMEOUT,
      });
      clearLegacyTokens();
      return true;
    } catch (error) {
      if (axios.isAxiosError(error) && error.response?.status === 401) {
        // 못 쓰는 토큰이거나 다른 탭이 방금 써서 바뀐 토큰이다.
        // 그 사이 저장된 값이 바뀌었으면(예전 화면이 새 토큰을 저장) 지우지 않고 다음 방문에 다시 시도한다.
        if (readLegacyRefreshToken() === refreshToken) clearLegacyTokens();
        return true;
      }
      // 그 밖의 실패(네트워크, 시간 초과 등)는 다음 방문에 다시 시도한다.
      return false;
    }
  };

  // 예전 헤더 refreshToken은 한 번 쓰면 바뀐다(로그인 쿠키는 바뀌지 않는다).
  // 여러 탭이 같은 토큰을 동시에 쓰지 않게 한다.
  if (typeof navigator !== "undefined" && navigator.locks) {
    try {
      return await navigator.locks.request(MIGRATION_LOCK, migrate);
    } catch {
      // 잠금을 쓸 수 없는 환경. 잠금 없이 옮겨도, 진 탭은 401을 받고 이긴 탭이 심은 쿠키로 로그인된다.
      return migrate();
    }
  }
  return migrate();
}

async function fetchMe(): Promise<{ me: MyProfileResponse | null; status?: number }> {
  try {
    const { data } = await axiosInstance.get<MyProfileResponse>("/me", { timeout: ME_TIMEOUT });
    return { me: data };
  } catch (error) {
    return { me: null, status: axios.isAxiosError(error) ? error.response?.status : undefined };
  }
}

async function restore(): Promise<MyProfileResponse | null> {
  if (!canUseCookieAuth) return null;

  // 확인하는 사이 다른 탭이 토큰을 옮기고 지울 수 있어, 예전 토큰이 있었는지 먼저 기억해 둔다.
  const hadLegacyToken = Boolean(readLegacyRefreshToken());

  let result = await fetchMe();
  if (!result.me && result.status === 401 && hadLegacyToken && (await migrateLegacyTokens())) {
    result = await fetchMe();
  }
  if (result.me) {
    clearLegacyTokens();
    return result.me;
  }
  // refreshToken 없이 남은 예전 값(access_token, user_id)은 쓸 곳이 없다.
  if (!readLegacyRefreshToken()) clearLegacyTokens();

  // 탈퇴한 계정의 access 쿠키가 남아 있는 경우. 쿠키 로그아웃을 부르면 서버가 남은 쿠키를 지운다.
  if (result.status === 404) await postLogout().catch(() => undefined);
  return null;
}

let restoring: Promise<MyProfileResponse | null> | null = null;

/** 쿠키로 로그인돼 있으면 내 정보를, 아니면 null을 돌려준다. */
export function restoreSession(): Promise<MyProfileResponse | null> {
  restoring ??= restore().finally(() => {
    restoring = null;
  });
  return restoring;
}

/** 로그인·회원가입 직후, 방금 심긴 쿠키로 로그인됐는지 새로 확인한다. */
export async function confirmSession(): Promise<MyProfileResponse | null> {
  // 먼저 시작된 확인은 쿠키가 심기기 전의 결과일 수 있어 그것이 끝난 뒤 다시 확인한다.
  await restoring?.catch(() => undefined);
  clearLegacyTokens();
  return restoreSession();
}

async function verify(): Promise<void> {
  const { isLoggedIn, user_id } = useAuthStore.getState();
  if (!isLoggedIn) return;

  const { me, status } = await fetchMe();

  // 확인하는 사이 이 탭에서 로그아웃했거나 다시 로그인했으면 이 결과는 쓰지 않는다.
  const current = useAuthStore.getState();
  if (!current.isLoggedIn || current.user_id !== user_id) return;

  if (me) {
    // 쿠키의 계정이 이 화면의 계정과 다르다. 새로 불러와 화면과 요청의 계정을 맞춘다.
    if (me.id.toString() !== user_id) window.location.reload();
    return;
  }
  // 탈퇴한 계정의 access 쿠키만 남은 경우. 남은 쿠키를 지우고 새로 불러온다.
  if (status === 404) {
    await postLogout().catch(() => undefined);
    window.location.reload();
  }
  // 401(로그아웃됨)은 axios 응답 처리에서 로그인 화면으로 보낸다. 그 밖의 실패는 다음 확인에 맡긴다.
}

let verifying: Promise<void> | null = null;

/**
 * 로그인 쿠키는 다른 탭·그리미티 보드와 함께 쓴다. 거기서 다른 계정으로 바꾸면
 * 이 탭의 요청은 새 계정으로 나가는데 화면은 이전 계정으로 남는다.
 * 탭으로 돌아왔을 때와 소켓이 다시 연결됐을 때, 쿠키의 계정이 이 화면의 계정과 같은지 확인한다.
 */
export function verifySession(): Promise<void> {
  verifying ??= verify().finally(() => {
    verifying = null;
  });
  return verifying;
}

export function startSession(queryClient: QueryClient, me: MyProfileResponse) {
  queryClient.removeQueries({ type: "inactive" });
  queryClient.setQueryData(MY_INFO_QUERY_KEY, me);
  useChatStore.getState().setHasUnreadMessages(me.hasUnreadChatMessage);
  useAuthStore.getState().setUserId(me.id.toString());
  useAuthStore.getState().setIsLoggedIn(true);
}

/** 로그아웃·탈퇴. 다음에 로그인하는 계정에게 이전 계정의 데이터가 보이지 않게 쿼리 캐시도 비운다. */
export function endSession(queryClient: QueryClient) {
  clearLegacyTokens();
  useAuthStore.getState().clearAuth();
  useChatStore.getState().reset();
  queryClient.clear();
}
