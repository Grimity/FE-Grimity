import axios from "axios";

import { baseUrl } from "@/constants/baseurl";
import { isWebSessionEnabled, setLogoutPending } from "@/utils/webSession";

const LOGOUT_TIMEOUT_MS = 5000;

const isUnauthorized = (error: unknown) =>
  axios.isAxiosError(error) && error.response?.status === 401;

/**
 * 로그아웃 요청 한 번. axiosInstance를 쓰지 않는다: 401이 나면 인터셉터가 토큰 갱신을 시도하고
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
      timeout: LOGOUT_TIMEOUT_MS,
    },
  );

/**
 * 서버에 로그아웃을 알린다. 실패해도 던지지 않는다(화면 로그아웃은 호출한 쪽이 그대로 진행한다).
 *
 * 요청이 401이 아닌 이유(네트워크 오류, 5xx, 시간 초과)로 실패하면 공유 로그인 쿠키가 남았을 수 있다.
 * 그대로 두면 다음 방문에 쿠키로 다시 로그인되므로 표시를 남겨 다음 진입 때 다시 로그아웃한다.
 * localStorage.clear() 뒤에 표시를 남겨야 하므로, 호출한 쪽은 저장소를 먼저 비우고 이 함수를 부른다.
 */
const postLogout = async (refreshToken: string | null): Promise<void> => {
  const webSession = isWebSessionEnabled();
  try {
    if (refreshToken) {
      try {
        await requestLogout(refreshToken);
      } catch (error) {
        // 401: 리프레시 토큰이 만료됐거나 이미 바뀌었다. 공유 로그인 쿠키는 남아 있을 수 있어 쿠키만으로 한 번 더 보낸다.
        if (!webSession || !isUnauthorized(error)) throw error;
        await requestLogout(null);
      }
    } else if (webSession) {
      await requestLogout(null);
    }
    setLogoutPending(false);
  } catch (error) {
    // 쿠키만 보낸 요청의 401은 유효한 쿠키 세션이 없다는 뜻이라 남은 것이 없다.
    if (isUnauthorized(error)) {
      setLogoutPending(false);
      return;
    }
    console.error("Logout failed", error);
    if (webSession) setLogoutPending(true);
  }
};

export default postLogout;
