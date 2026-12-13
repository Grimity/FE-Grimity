import axios from "axios";
import type { QueryClient } from "@tanstack/react-query";
import type { MyProfileResponse } from "@grimity/dto";

import postLogout from "@/api/auth/postLogout";
import { MY_INFO_QUERY_KEY } from "@/api/users/getMe";

import axiosInstance, { baseUrl, canUseCookieAuth } from "@/constants/baseurl";

import { useAuthStore } from "@/states/authStore";
import { useChatStore } from "@/states/chatStore";

/** 쿠키 인증으로 바꾸기 전에 localStorage에 저장하던 값 */
const LEGACY_KEYS = ["access_token", "refresh_token", "user_id"];
const MIGRATION_LOCK = "grimity-auth-migration";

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
      // 그 밖의 실패(네트워크 등)는 다음 방문에 다시 시도한다.
      return false;
    }
  };

  // refreshToken은 한 번 쓰면 바뀌므로 여러 탭이 동시에 쓰지 않게 한다.
  if (typeof navigator !== "undefined" && navigator.locks) {
    try {
      return await navigator.locks.request(MIGRATION_LOCK, migrate);
    } catch {
      return migrate();
    }
  }
  return migrate();
}

async function fetchMe(): Promise<{ me: MyProfileResponse | null; status?: number }> {
  try {
    const { data } = await axiosInstance.get<MyProfileResponse>("/me");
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

export function startSession(queryClient: QueryClient, me: MyProfileResponse) {
  queryClient.setQueryData(MY_INFO_QUERY_KEY, me);
  useChatStore.getState().setHasUnreadMessages(me.hasUnreadChatMessage);
  useAuthStore.getState().setUserId(me.id.toString());
  useAuthStore.getState().setIsLoggedIn(true);
}

export function endSession() {
  clearLegacyTokens();
  useAuthStore.getState().clearAuth();
  useChatStore.getState().reset();
}
