import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/router";

import { useDetails } from "@/api/feeds/getFeedsId";
import { CreateFeedRequest } from "@/api/feeds/putFeedsId";
import type { FeedDetailResponse } from "@/api/generated/model";

import { useAuthStore } from "@/states/authStore";

import Loader from "@/components/Layout/Loader/Loader";
import FeedForm from "@/components/Upload/FeedForm/FeedForm";

import { useToast } from "@/hooks/useToast";
import { useFeedSubmit } from "@/hooks/useFeedSubmit";

import type { FeedData } from "@/components/Upload/FeedForm/FeedForm.types";

const VISIBILITY_FIELDS = ["isPublic", "isAdult"] as const;

interface EditFeedsProps {
  id: string;
}

export default function EditFeeds({ id }: EditFeedsProps) {
  const router = useRouter();

  const [formHandlers, setFormHandlers] = useState<{ resetUnsavedChanges: () => void } | null>(
    null,
  );

  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const user_id = useAuthStore((state) => state.user_id);
  const { showToast } = useToast();
  const { submitFeed, isSubmitting } = useFeedSubmit();

  const {
    data,
    isLoading: isFetching,
    isSuccess,
    isError,
    isFetchedAfterMount,
  } = useDetails(id, { refetchOnMount: "always" });
  const authorId = data?.author.id;

  const [loadedFeed, setLoadedFeed] = useState<FeedDetailResponse>();

  if (!loadedFeed && isSuccess && isFetchedAfterMount) setLoadedFeed(data);

  const everChangedFieldsRef = useRef(new Set<(typeof VISIBILITY_FIELDS)[number]>());

  useEffect(() => {
    if (isFetching) return;
    if (!isLoggedIn) {
      showToast("로그인 후 작성 가능합니다.", "warning");
      router.push("/");
    } else if (authorId && user_id !== authorId) {
      showToast("수정 권한이 없습니다.", "error");
      router.push("/");
    }
  }, [isLoggedIn, router, user_id, authorId, showToast, isFetching]);

  if (!loadedFeed) {
    if (isError && isFetchedAfterMount) {
      return <div>피드 데이터를 불러오지 못했습니다.</div>;
    }
    return <Loader />;
  }

  const initialValues: FeedData = {
    title: loadedFeed.title,
    content: loadedFeed.content,
    tags: loadedFeed.tags,
    images: loadedFeed.cards.map((name) => ({
      name,
      url: name,
      originalName: name,
    })),
    thumbnailName: loadedFeed.thumbnail,
    thumbnailUrl: loadedFeed.thumbnail,
    albumId: loadedFeed.album?.id || null,
    albumName: loadedFeed.album?.name || "",
    isPublic: loadedFeed.isPublic,
    isAdult: loadedFeed.isAdult,
  };

  const handleSubmit = (formData: CreateFeedRequest) => {
    const request = { ...formData };
    VISIBILITY_FIELDS.forEach((field) => {
      if (formData[field] !== initialValues[field]) everChangedFieldsRef.current.add(field);
      if (!everChangedFieldsRef.current.has(field)) delete request[field];
    });

    submitFeed({
      isEditMode: true,
      id,
      data: request,
      onSuccess: () => formHandlers?.resetUnsavedChanges(),
    });
  };

  return (
    <FeedForm
      isEditMode
      initialValues={initialValues}
      onSubmit={handleSubmit}
      isSubmitting={isSubmitting}
      onStateUpdate={setFormHandlers}
    />
  );
}
