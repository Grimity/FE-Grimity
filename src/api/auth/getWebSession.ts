import axios from "axios";

import { baseUrl } from "@/constants/baseurl";
import { isWebSessionEnabled } from "@/utils/webSession";

interface WebSessionTokens {
  accessToken: string;
  refreshToken: string;
}

// 응답이 늦으면 첫 진입 인증 확인(isAuthReady)이 그만큼 늦어지므로 오래 기다리지 않는다.
const WEB_SESSION_TIMEOUT_MS = 3000;

let pending: Promise<WebSessionTokens | null> | null = null;

const requestWebSession = async (): Promise<WebSessionTokens | null> => {
  try {
    const { data } = await axios.get<Partial<WebSessionTokens>>(`${baseUrl}/auth/refresh`, {
      withCredentials: true,
      timeout: WEB_SESSION_TIMEOUT_MS,
    });
    if (typeof data?.accessToken !== "string" || typeof data?.refreshToken !== "string") {
      return null;
    }
    return { accessToken: data.accessToken, refreshToken: data.refreshToken };
  } catch {
    return null;
  }
};

/**
 * 그리미티 보드(board.grimity.com)에서 로그인한 공유 쿠키(grimity_session)로 www 로그인을 복원한다.
 * localStorage에 토큰이 없을 때만 부른다. 쿠키가 없거나 만료됐거나 응답이 늦으면 null(비로그인).
 *
 * - 헤더가 있으면 서버가 쿠키를 보지 않으므로 Authorization 헤더를 붙이지 않는다.
 *   그래서 Bearer 토큰을 붙이는 axiosInstance 대신 axios를 바로 쓴다(401 재시도 인터셉터도 타지 않는다).
 * - 쿠키는 HttpOnly라 스크립트에서 있는지 알 수 없어 요청으로 확인한다.
 * - 서버는 복원할 때마다 www용 리프레시 토큰을 새로 만든다. 동시에 여러 번 불려도 요청은 한 번만 보낸다.
 */
const getWebSession = (): Promise<WebSessionTokens | null> => {
  if (!isWebSessionEnabled()) return Promise.resolve(null);
  pending ??= requestWebSession().finally(() => {
    pending = null;
  });
  return pending;
};

export default getWebSession;
