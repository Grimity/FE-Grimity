import axiosInstance from "@/constants/baseurl";
import axios from "axios";
import { useQuery, type UseQueryOptions } from "@tanstack/react-query";
import { baseUrl } from "@/constants/baseurl";
import type { FeedDetailResponse, FeedMetaResponse } from "@/api/generated/model";
export type { FeedMetaResponse };

export async function getDetails(id: string): Promise<FeedDetailResponse> {
  try {
    const response = await axiosInstance.get(`/feeds/${id}`);

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      if (error.response?.status === 404) {
        throw new Error("DELETED_FEED");
      }
    }
    console.error("Error fetching details:", error);
    throw error;
  }
}

export async function getSSRDetails(id: string): Promise<FeedMetaResponse> {
  try {
    const response = await axios.get(`${baseUrl}/feeds/${id}/meta`, {
      params: { id },
    });

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error) && error.response?.status === 404) {
      throw new Error("DELETED_FEED");
    }
    console.error("Error fetching details:", error);
    throw error;
  }
}

export function useDetails(
  id?: string,
  { refetchOnMount = false }: Pick<UseQueryOptions<FeedDetailResponse>, "refetchOnMount"> = {},
) {
  return useQuery<FeedDetailResponse>({
    queryKey: ["details", id],
    queryFn: () => getDetails(id!),
    enabled: !!id,
    refetchOnMount,
    refetchOnReconnect: false,
    refetchOnWindowFocus: false,
    staleTime: 5 * 60 * 1000,
    gcTime: 10 * 60 * 1000,
    retry: (failureCount, error) => error.message !== "DELETED_FEED" && failureCount < 3,
  });
}
