import axios from "axios";

import { baseUrl } from "@/constants/baseurl";
import { isWebSessionEnabled } from "@/utils/webSession";

interface WebSessionTokens {
  accessToken: string;
  refreshToken: string;
}

/**
 * 그리미티 보드(board.grimity.com)에서 로그인한 공유 쿠키(grimity_session)로 www 로그인을 복원한다.
 * localStorage에 토큰이 없을 때만 부른다. 쿠키가 없거나 만료됐으면 null(비로그인).
 *
 * - 헤더가 있으면 서버가 쿠키를 보지 않으므로 Authorization 헤더를 붙이지 않는다.
 *   그래서 Bearer 토큰을 붙이는 axiosInstance 대신 axios를 바로 쓴다(401 재시도 인터셉터도 타지 않는다).
 * - 쿠키는 HttpOnly라 스크립트에서 있는지 알 수 없어 요청으로 확인한다.
 */
const getWebSession = async (): Promise<WebSessionTokens | null> => {
  if (!isWebSessionEnabled()) return null;
  try {
    const response = await axios.get<WebSessionTokens>(`${baseUrl}/auth/refresh`, {
      withCredentials: true,
    });
    return response.data;
  } catch {
    return null;
  }
};

export default getWebSession;
