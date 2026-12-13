import { useCallback } from "react";
import { useRouter } from "next/router";

import postLogout from "@/api/auth/postLogout";

import { useAuthStore } from "@/states/authStore";
import { useChatStore } from "@/states/chatStore";

export function useLogout() {
  const router = useRouter();
  const setIsLoggedIn = useAuthStore((s) => s.setIsLoggedIn);
  const setAccessToken = useAuthStore((s) => s.setAccessToken);
  const setUserId = useAuthStore((s) => s.setUserId);
  const resetChat = useChatStore((s) => s.reset);

  return useCallback(async () => {
    const refreshToken = localStorage.getItem("refresh_token");
    // 저장소를 먼저 비운다. postLogout이 실패 표시를 남길 수 있는데 clear()가 그것까지 지우면 안 된다.
    localStorage.clear();
    try {
      await postLogout(refreshToken);
    } finally {
      setIsLoggedIn(false);
      setAccessToken("");
      setUserId("");
      resetChat();
      router.push("/");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }, [resetChat, router, setAccessToken, setIsLoggedIn, setUserId]);
}
