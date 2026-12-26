import { useQuery } from "@tanstack/react-query";
import { useAuthStore } from "@/states/authStore";
import axiosInstance from "@/constants/baseurl";
import type { MyProfileResponse } from "@/api/generated/model";

export const MY_INFO_QUERY_KEY = ["myInfo"];

export async function getMyInfo(): Promise<MyProfileResponse> {
  try {
    const response = await axiosInstance.get("/me");

    return response.data;
  } catch (error) {
    console.error("Error fetching Profile:", error);
    throw new Error("Failed to fetch Profile");
  }
}

export function useMyData() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  return useQuery<MyProfileResponse>({
    queryKey: MY_INFO_QUERY_KEY,
    queryFn: getMyInfo,
    enabled: isLoggedIn,
    refetchOnMount: false,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
  });
}
