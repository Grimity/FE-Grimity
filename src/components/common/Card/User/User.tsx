import { useState } from "react";
import clsx from "clsx";
import Icon from "@/components/common/Icon/Icon";
import SolidButton from "@/components/common/Button/SolidButton/SolidButton";
import OutlinedButton from "@/components/common/Button/OutlinedButton/OutlinedButton";
import ResponsiveImage from "@/components/ResponsiveImage/ResponsiveImage";
import Thumbnail from "@/components/common/Thumbnail/Thumbnail";
import UserAvatar from "@/components/common/Avatar/UserAvatar/UserAvatar";
import {
  useKeyDownActivate,
  useToggleWithCallback,
  useUserCardFollow,
} from "@/hooks/useCardInteraction";
import styles from "./User.module.scss";
import type {
  UserCardProps,
  UserCardImageItem,
  DefaultUserCardProps,
  SearchUserCardProps,
  TagViewUserCardProps,
} from "./User.types";
import { THUMBNAIL_PATH } from "@/constants/imageUrl";
import UserItem from "../../Cell/UserItem/UserItem";

function UserCardImage({ image }: { image: UserCardImageItem }) {
  const isControlled = image.isLiked !== undefined;
  const [internalLiked, setInternalLiked] = useState(false);
  const isLiked = isControlled ? image.isLiked! : internalLiked;

  const toggleLike = useToggleWithCallback(isControlled, setInternalLiked, image.onLikeClick);

  const handleLikeClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleLike();
  };

  return (
    <div className={styles.imageItem}>
      <ResponsiveImage
        src={image.url ?? THUMBNAIL_PATH}
        alt=""
        className={styles.image}
        mobileSize={600}
        desktopSize={1200}
      />
      {image.url && image.onLikeClick && (
        <button
          className={clsx(styles.likeBtn, isLiked && styles.likeBtnActive)}
          onClick={handleLikeClick}
          aria-pressed={isLiked}
          aria-label={isLiked ? "좋아요 취소" : "좋아요"}
        >
          <span className={styles.heartStack}>
            {!isLiked && (
              <Icon
                name="heart-fill"
                size={20}
                color="white"
                className={styles.heartStackBg}
              />
            )}
            <Icon
              name={isLiked ? "heart-fill" : "heart"}
              size={20}
              className={styles.heartStackFg}
            />
          </span>
        </button>
      )}
    </div>
  );
}

function TagViewCard({ bannerUrl, tagText, onClick, className }: TagViewUserCardProps) {
  const keyDownOnArticle = useKeyDownActivate(onClick);
  const resolvedBannerUrl = bannerUrl?.trim() || undefined;

  return (
    <article
      className={clsx(styles.tagView, className)}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={keyDownOnArticle}
    >
      <div className={styles.tagViewBg}>
        {resolvedBannerUrl ? (
          <ResponsiveImage
            src={resolvedBannerUrl}
            alt=""
            className={styles.tagViewBgImage}
            mobileSize={600}
            desktopSize={1200}
          />
        ) : (
          <Thumbnail alt="" ratio="3/4" className={styles.tagViewBgThumbnail} />
        )}
        <div className={styles.tagViewOverlay} aria-hidden />
      </div>
      <div className={styles.tagViewBody}>
        {tagText && <p className={styles.tagViewTagText}>{tagText}</p>}
      </div>
    </article>
  );
}

function SearchCard({
  avatarUrl,
  bannerUrl,
  nickname,
  followerCount = 0,
  isFollowing: isFollowingProp,
  content,
  onClick,
  onFollowClick,
  className,
}: SearchUserCardProps) {
  const { isFollowing, handleFollowClick } = useUserCardFollow(
    isFollowingProp,
    onFollowClick,
  );

  const keyDownOnArticle = useKeyDownActivate(onClick);
  const nicknameText = typeof nickname === "string" ? nickname : "";
  const resolvedBannerUrl = bannerUrl?.trim() || undefined;

  return (
    <article
      className={clsx(styles.search, className)}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={keyDownOnArticle}
    >
      <div className={styles.searchBanner}>
        <Thumbnail
          src={resolvedBannerUrl}
          alt=""
          ratio="4/1"
          className={styles.searchBannerThumbnail}
        />
      </div>
      <div className={styles.searchBody}>
        <div className={styles.searchTop}>
          <div className={styles.searchAvatar}>
            <UserAvatar
              avatarUrl={avatarUrl}
              nickname={nicknameText}
              imageClassName={styles.searchAvatarImage}
              mobileSize={300}
              desktopSize={300}
              fallbackIconSize={40}
            />
          </div>
          <div className={styles.searchInfo}>
            <div className={styles.searchHeader}>
              <div className={styles.searchHeaderContent}>
                <span className={styles.searchNickname}>{nickname}</span>
                <p className={styles.searchFollowerCount}>
                  팔로워 <span className={styles.searchFollowerCountValue}>{followerCount}</span>
                </p>
              </div>
              {isFollowing ? (
                <OutlinedButton size="small" onClick={handleFollowClick}>
                  팔로잉
                </OutlinedButton>
              ) : (
                <SolidButton size="small" onClick={handleFollowClick}>
                  팔로우
                </SolidButton>
              )}
            </div>
            <p className={styles.searchContent}>{content ?? ''}</p>
          </div>
        </div>
      </div>
    </article>
  );
}

function DefaultCard({
  avatarUrl,
  nickname,
  followerCount = 0,
  followingCount,
  isFollowing: isFollowingProp,
  images = [],
  onClick,
  onFollowClick,
  className,
}: DefaultUserCardProps) {
  const { isFollowing, handleFollowClick } = useUserCardFollow(
    isFollowingProp,
    onFollowClick,
  );

  const keyDownOnArticle = useKeyDownActivate(onClick);

  return (
    <article
      className={clsx(styles.userCard, className)}
      role={onClick ? "button" : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={keyDownOnArticle}
    >
      <div className={styles.header}>
        <UserItem
          type="follow"
          profileImage={avatarUrl}
          nickname={nickname}
          nicknameClassName={styles.nickname}
          followerCount={followerCount.toString()}
          followingCount={followingCount != null ? followingCount.toString() : undefined}
        >
          {isFollowing ? (
            <OutlinedButton size="small" className={styles.followButton} onClick={handleFollowClick}>
              팔로잉
            </OutlinedButton>
          ) : (
            <SolidButton size="small" className={styles.followButton} onClick={handleFollowClick}>
              팔로우
            </SolidButton>
          )}
        </UserItem>
      </div>
      {images.length > 0 && (
        <div className={styles.imageGrid}>
          {images.map((img, i) => (img ? <UserCardImage key={i} image={img} /> : null))}
        </div>
      )}
    </article>
  );
}

export default function UserCard(props: UserCardProps) {
  if (props.variant === "tagView") return <TagViewCard {...props} />;
  if (props.variant === "search") return <SearchCard {...props} />;
  return <DefaultCard {...props} />;
}
