import axiosInstance from "@/constants/baseurl";
import { isWebSessionEnabled, setLogoutPending } from "@/utils/webSession";

export enum AuthProvider {
  GOOGLE = "GOOGLE",
  KAKAO = "KAKAO",
  APPLE = "APPLE",
}

interface LoginRequest {
  provider: AuthProvider;
  providerAccessToken: string;
}

interface LoginResponse {
  accessToken: string;
  refreshToken: string;
  id: string;
}

const postLogin = async ({ provider, providerAccessToken }: LoginRequest) => {
  // withCredentials: 서버가 심는 공유 로그인 쿠키를 받아 그리미티 보드와 로그인을 공유한다.
  const response = await axiosInstance.post<LoginResponse>(
    "/auth/login",
    {
      provider,
      providerAccessToken,
    },
    { withCredentials: isWebSessionEnabled() },
  );

  // 새로 로그인했으므로 지난 로그아웃 실패 표시는 지운다(서버가 쿠키를 새 세션으로 바꾼다).
  setLogoutPending(false);

  return response.data;
};

export type { LoginResponse };
export default postLogin;
