import axiosInstance from "@/constants/baseurl";

/** 탈퇴가 끝나면 서버가 이 계정의 로그인 쿠키도 지운다. */
export async function deleteMe(): Promise<void> {
  await axiosInstance.delete("/me");
}
