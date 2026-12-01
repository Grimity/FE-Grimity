import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";

import UserHover from "@/components/common/Card/UserHover/UserHover";
import { useUserDataByUrl } from "@/api/users/getId";
import { useAuthStore } from "@/states/authStore";
import { usePutFollow } from "@/api/users/putIdFollow";
import { useDeleteFollow } from "@/api/users/deleteIdFollow";
import { useToast } from "@/hooks/useToast";

import styles from "./AlbumAuthorNickname.module.scss";

const HOVER_OPEN_DELAY = 200;
const HOVER_CLOSE_DELAY = 150;
const HOVER_CARD_HEIGHT = 350;
const HOVER_GAP = 10;

interface AlbumAuthorNicknameProps {
  nickname: string;
  authorUrl?: string;
}

type Position = {
  left: number;
  /** 위쪽 배치: 카드 하단이 닉네임 위 10px 에 닿도록 viewport 하단 기준 bottom 으로 앵커 */
  bottom?: number;
  /** 아래쪽 배치: 카드 상단이 닉네임 아래 10px */
  top?: number;
  placement: "top" | "bottom";
};

export default function AlbumAuthorNickname({ nickname, authorUrl }: AlbumAuthorNicknameProps) {
  const wrapRef = useRef<HTMLSpanElement | null>(null);
  const openTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [mounted, setMounted] = useState(false);
  const [isHoverEnabled, setIsHoverEnabled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [position, setPosition] = useState<Position | null>(null);

  const isLoggedIn = useAuthStore((state) => state.isLoggedIn);
  const { showToast } = useToast();
  const { mutate: putFollow } = usePutFollow();
  const { mutate: deleteFollow } = useDeleteFollow();

  const enabledFetch = isHoverEnabled && !!authorUrl;
  const { data: profile } = useUserDataByUrl(enabledFetch ? authorUrl! : null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const clearTimers = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  useEffect(() => clearTimers, [clearTimers]);

  const computePosition = useCallback((): Position | null => {
    const rect = wrapRef.current?.getBoundingClientRect();
    if (!rect) return null;
    const placement: "top" | "bottom" = rect.top >= HOVER_CARD_HEIGHT ? "top" : "bottom";
    if (placement === "top") {
      return {
        left: rect.left,
        bottom: window.innerHeight - rect.top + HOVER_GAP,
        placement,
      };
    }
    return {
      left: rect.left,
      top: rect.bottom + HOVER_GAP,
      placement,
    };
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (!authorUrl) return;
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    openTimerRef.current = setTimeout(() => {
      const next = computePosition();
      if (!next) return;
      setPosition(next);
      setIsHoverEnabled(true);
      setIsOpen(true);
    }, HOVER_OPEN_DELAY);
  }, [authorUrl, computePosition]);

  const handleMouseLeave = useCallback(() => {
    if (openTimerRef.current) {
      clearTimeout(openTimerRef.current);
      openTimerRef.current = null;
    }
    closeTimerRef.current = setTimeout(() => setIsOpen(false), HOVER_CLOSE_DELAY);
  }, []);

  const cancelClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
  }, []);

  const handleFollowClick = () => {
    if (!profile) return;
    if (!isLoggedIn) {
      showToast("로그인이 필요합니다.", "warning");
      return;
    }
    if (profile.isFollowing) {
      deleteFollow({ id: profile.id });
    } else {
      putFollow({ id: profile.id });
    }
  };

  if (!authorUrl) return <>{nickname}</>;

  const nicknameNode = (
    <Link
      href={`/${authorUrl}`}
      className={styles.nicknameLink}
      onClick={(e) => e.stopPropagation()}
    >
      {nickname}
    </Link>
  );

  return (
    <span
      ref={wrapRef}
      className={styles.nicknameWrap}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {nicknameNode}

      {mounted &&
        isOpen &&
        profile &&
        position &&
        createPortal(
          <div
            className={styles.hoverPopup}
            style={{
              left: position.left,
              top: position.top,
              bottom: position.bottom,
            }}
            onMouseEnter={cancelClose}
            onMouseLeave={handleMouseLeave}
          >
            <UserHover
              isFollowing={profile.isFollowing}
              bannerUrl={profile.backgroundImage ?? undefined}
              avatarUrl={profile.image ?? undefined}
              nickname={profile.name}
              content={profile.description}
              onFollowClick={handleFollowClick}
            />
          </div>,
          document.body,
        )}
    </span>
  );
}
