import { useQuery } from "@tanstack/react-query";
import { NotificationResponse } from "@grimity/dto";
import axiosInstance from "@/constants/baseurl";
import { useAuthStore } from "@/states/authStore";

export async function getNotifications(): Promise<NotificationResponse[]> {
  const response = await axiosInstance.get("/notifications");
  return response.data as NotificationResponse[];
}

export function useGetNotifications() {
  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);

  return useQuery<NotificationResponse[]>({
    queryKey: ["getNotifications"],
    queryFn: getNotifications,
    enabled: isLoggedIn,
  });
}
