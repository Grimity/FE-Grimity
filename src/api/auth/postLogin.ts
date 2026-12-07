import axiosInstance from "@/constants/baseurl";
import { isWebSessionEnabled } from "@/utils/webSession";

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

  return response.data;
};

export type { LoginResponse };
export default postLogin;
