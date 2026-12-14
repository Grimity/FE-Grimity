import { useCallback } from "react";
import { useRouter } from "next/router";

import axios from "axios";
import { useQueryClient } from "@tanstack/react-query";

import postLogout from "@/api/auth/postLogout";

import { useToastStore } from "@/states/toastState";

import { endSession } from "@/utils/authSession";

export function useLogout() {
  const router = useRouter();
  const queryClient = useQueryClient();

  return useCallback(async () => {
    try {
      await postLogout();
    } catch (error) {
      // 401은 이미 끝난 로그인이다(서버가 남은 쿠키를 지운다).
      // 그 밖의 실패는 쿠키가 그대로 남아, 로그아웃된 척하면 새로고침 때 다시 로그인된다.
      if (!(axios.isAxiosError(error) && error.response?.status === 401)) {
        console.error("Logout failed", error);
        useToastStore.getState().showToast("로그아웃에 실패했습니다. 다시 시도해주세요.", "error");
        return;
      }
    }

    endSession(queryClient);
    router.push("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [queryClient, router]);
}
