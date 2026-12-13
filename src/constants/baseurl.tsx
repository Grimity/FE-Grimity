import axios, { InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/states/authStore";
import { isWebSessionEnabled } from "@/utils/webSession";
export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: { "Content-Type": "application/json" },
});

// 토큰 갱신은 한 번에 하나만 보낸다. 리프레시 토큰은 쓸 때마다 바뀌어서,
// 401을 받은 요청들이 각자 갱신하면 하나만 성공하고 나머지는 실패해 로그아웃된다.
let refreshing: Promise<string> | null = null;

const refreshAccessToken = (refreshToken: string): Promise<string> => {
  refreshing ??= axios
    // withCredentials: 공유 로그인 쿠키(그리미티 보드)의 만료도 함께 연장된다. 인증은 헤더가 우선이다.
    .get(`${baseUrl}/auth/refresh`, {
      headers: { Authorization: `Bearer ${refreshToken}` },
      withCredentials: isWebSessionEnabled(),
    })
    .then((response) => {
      const { accessToken, refreshToken: newRefreshToken } = response.data;

      useAuthStore.getState().setAccessToken(accessToken);
      useAuthStore.getState().setIsLoggedIn(true);
      localStorage.setItem("access_token", accessToken);
      localStorage.setItem("refresh_token", newRefreshToken);

      return accessToken as string;
    })
    .finally(() => {
      refreshing = null;
    });
  return refreshing;
};

axiosInstance.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    const { access_token } = useAuthStore.getState();

    if (config.headers["exclude-access-token"]) {
      delete config.headers["exclude-access-token"];
      return config;
    }

    if (access_token) {
      config.headers.Authorization = `Bearer ${access_token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

axiosInstance.interceptors.response.use(
  (response) => {
    if (response.config.headers["is-delete-account"] === "true") {
      return response;
    }
    return response;
  },

  async (error) => {
    const originalRequest = error.config;

    if (originalRequest.headers["is-delete-account"] === "true") {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      const refreshToken = localStorage.getItem("refresh_token");

      if (!refreshToken) {
        // 첫 진입 인증 확인(Layout, 공유 쿠키 복원 포함)이 끝나기 전에는 상태를 건드리지 않는다.
        // 여기서 isAuthReady를 먼저 켜면 복원이 끝나기 전에 로그인 필수 페이지가 /login으로 보낸다.
        if (useAuthStore.getState().isAuthReady) {
          useAuthStore.getState().clearAuth();
        }
        return Promise.reject(error);
      }

      if (!originalRequest._retry) {
        originalRequest._retry = true;

        // 요청을 보낸 뒤 토큰이 바뀌었으면(공유 쿠키 복원, 다른 요청의 갱신) 갱신하지 않고 지금 토큰으로 다시 보낸다.
        // 토큰 없이 나간 요청이 복원 뒤에 401로 돌아온 경우도 여기에 해당한다.
        const currentToken = useAuthStore.getState().access_token;
        if (currentToken && originalRequest.headers.Authorization !== `Bearer ${currentToken}`) {
          originalRequest.headers.Authorization = `Bearer ${currentToken}`;
          return axiosInstance(originalRequest);
        }

        try {
          const accessToken = await refreshAccessToken(refreshToken);
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          return axiosInstance(originalRequest);
        } catch (refreshError) {
          console.error("Failed to refresh token", refreshError);
          localStorage.clear();
          useAuthStore.getState().clearAuth();
          if (typeof window !== "undefined") {
            window.location.href = "/login";
          }
          return Promise.reject(refreshError);
        }
      }
    }

    return Promise.reject(error);
  },
);

export default axiosInstance;
