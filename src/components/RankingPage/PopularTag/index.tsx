import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import Link from "next/link";

import { useTagsPopular } from "@/api/tags/getTagsPopular";
import { useGlobalLoading } from "@/hooks/useGlobalLoading";

import Tag from "./Tag/Tag";

import styles from "./PopularTag.module.scss";

export default function PopularTag() {
  const { data, isLoading } = useTagsPopular();
  useGlobalLoading(isLoading);

  if (isLoading) return null;

  return (
    <div className={styles.container}>
      <h2 className={styles.title}>인기 태그</h2>
      <Swiper spaceBetween={14} slidesPerView="auto" className={styles.swiper}>
        {data?.map((tag) => (
          <SwiperSlide key={tag.tagName} className={styles.slide}>
            <Link href={`/search?tab=feed&keyword=${encodeURIComponent(tag.tagName)}`}>
              <Tag tagName={tag.tagName} thumbnail={tag.thumbnail} />
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}
