import axios from "axios";
import { useAuthStore } from "@/states/authStore";
export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

/**
 * 로그인은 API 서버가 심는 HttpOnly 쿠키(grimity_access·grimity_refresh)로만 유지한다.
 * 서버가 쿠키 인증을 허용한 주소(AUTH_ALLOWED_ORIGINS)에서만 쿠키를 주고받는다.
 * 그 밖의 주소(Vercel 미리보기 등)에서 쿠키를 붙이면 브라우저가 응답을 전부 막으므로,
 * 거기서는 쿠키 없이 요청하고 로그인 없이 둘러보기만 된다.
 */
const COOKIE_AUTH_ORIGINS = [
  "https://www.grimity.com",
  "https://grimity.com",
  "http://localhost:3000",
  "http://localhost:3001",
];

export const canUseCookieAuth =
  typeof window !== "undefined" && COOKIE_AUTH_ORIGINS.includes(window.location.origin);

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: { "Content-Type": "application/json" },
  withCredentials: canUseCookieAuth,
});

axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    // access 쿠키가 만료돼도 서버가 refresh 쿠키로 확인해 같은 응답에 다시 심어 준다.
    // 그런데도 401이면 로그인이 끝난 것이다(만료, 다른 탭·보드에서 로그아웃).
    // 로그아웃 요청의 401은 useLogout이 직접 처리한다.
    const isLogout = error.config?.url === "/auth/logout";
    if (error.response?.status === 401 && !isLogout && useAuthStore.getState().isLoggedIn) {
      useAuthStore.getState().clearAuth();
      // 로그인 화면으로 새로 이동해 메모리에 남은 이전 로그인의 데이터(쿼리 캐시·채팅·소켓)를 비운다.
      // 다시 로그인하면 보던 페이지로 돌아온다.
      if (typeof window !== "undefined") {
        const { pathname, search } = window.location;
        window.location.href = pathname.startsWith("/login")
          ? "/login"
          : `/login?redirect=${encodeURIComponent(pathname + search)}`;
      }
    }
    return Promise.reject(error);
  },
);

export default axiosInstance;
