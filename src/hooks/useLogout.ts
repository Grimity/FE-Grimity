import { useCallback } from "react";
import { useRouter } from "next/router";
import axios from "axios";

import { baseUrl } from "@/constants/baseurl";
import { useAuthStore } from "@/states/authStore";
import { useChatStore } from "@/states/chatStore";
import { isWebSessionEnabled } from "@/utils/webSession";

/**
 * 로그아웃 요청. axiosInstance를 쓰지 않는다: 401이 나면 인터셉터가 토큰 갱신을 시도하고
 * 실패하면 /login으로 새로고침하는데, 로그아웃은 실패해도 화면에서 로그아웃만 하면 되기 때문이다.
 *
 * - 헤더(리프레시 토큰)가 있으면 서버는 헤더로 로그아웃하고, 공유 로그인 쿠키가 같은 사용자 것이면 쿠키도 지운다.
 * - 헤더가 없으면 쿠키로 로그아웃한다.
 */
const requestLogout = (refreshToken: string | null) =>
  axios.post(
    `${baseUrl}/auth/logout`,
    {},
    {
      headers: refreshToken ? { Authorization: `Bearer ${refreshToken}` } : {},
      withCredentials: isWebSessionEnabled(),
    },
  );

export function useLogout() {
  const router = useRouter();
  const setIsLoggedIn = useAuthStore((s) => s.setIsLoggedIn);
  const setAccessToken = useAuthStore((s) => s.setAccessToken);
  const setUserId = useAuthStore((s) => s.setUserId);
  const resetChat = useChatStore((s) => s.reset);

  return useCallback(async () => {
    try {
      const refreshToken = localStorage.getItem("refresh_token");
      try {
        if (refreshToken) {
          await requestLogout(refreshToken);
        } else if (isWebSessionEnabled()) {
          await requestLogout(null);
        }
      } catch (error) {
        // 리프레시 토큰이 만료됐어도 공유 로그인 쿠키는 남아 있을 수 있다.
        // 쿠키가 남으면 다음 방문에 쿠키로 다시 로그인되므로 쿠키만으로 한 번 더 로그아웃한다.
        if (refreshToken && isWebSessionEnabled()) {
          await requestLogout(null);
        } else {
          throw error;
        }
      }
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      localStorage.clear();
      setIsLoggedIn(false);
      setAccessToken("");
      setUserId("");
      resetChat();
      router.push("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [resetChat, router, setAccessToken, setIsLoggedIn, setUserId]);
}
