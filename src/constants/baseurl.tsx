import axios, { InternalAxiosRequestConfig } from "axios";
import { useAuthStore } from "@/states/authStore";
import { isWebSessionEnabled } from "@/utils/webSession";
export const baseUrl = process.env.NEXT_PUBLIC_BASE_URL;

const axiosInstance = axios.create({
  baseURL: baseUrl,
  headers: { "Content-Type": "application/json" },
});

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

        try {
          // withCredentials: 공유 로그인 쿠키(그리미티 보드)의 만료도 함께 연장된다. 인증은 헤더가 우선이다.
          const response = await axios.get(`${baseUrl}/auth/refresh`, {
            headers: {
              Authorization: `Bearer ${refreshToken}`,
            },
            withCredentials: isWebSessionEnabled(),
          });

          const { accessToken, refreshToken: newRefreshToken } = response.data;

          useAuthStore.getState().setAccessToken(accessToken);
          useAuthStore.getState().setIsLoggedIn(true);
          localStorage.setItem("access_token", accessToken);
          localStorage.setItem("refresh_token", newRefreshToken);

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
