import clsx from "clsx";
import Icon from "@/components/common/Icon/Icon";
import RadioButton from "@/components/common/Control/RadioButton/RadioButton";
import Bookmark from "@/components/common/Control/Bookmark/Bookmark";
import IconButton from "@/components/common/Button/IconButton/IconButton";
import NumberBadge from "@/components/common/PushBadge/NumberBadge/NumberBadge";
import Divider from "@/components/common/Divider/Divider";
import ActionMenu from "@/components/common/Navigation/ActionMenu/ActionMenu";
import UserInfo from "../UserInfo/UserInfo";
import styles from "./UserItem.module.scss";
import { UserItemProps } from "./UserItem.types";
import Avatar from "@/components/common/Avatar/Avatar";
import ResponsiveImage from "@/components/ResponsiveImage/ResponsiveImage";

// ============================================
// UserItem component
// ============================================

export default function UserItem({
  type = "default",
  className,
  children,
  profileImage,
  nickname,
  nicknameClassName,
  userId,
  followerCount,
  followingCount,
  selected = false,
  category,
  message,
  time,
  read = false,
  onClose,
  brandIcon,
  siteName,
  url,
  tag,
  showTag = false,
  postTitle,
  body,
  commentCount,
  thumbnailUrl,
  showBookmark = true,
  bookmarkActive = false,
  onBookmarkClick,
  heartCount,
  viewCount,
  timeCount,
  chattingCount,
  commentText,
  mentionName,
  likeCount,
  isLiked = false,
  isAuthor,
  onLikeClick,
  onReplyClick,
  onProfileClick,
  onMenuClick,
  menuItems,
  menuOpen = false,
  onMenuOpenChange,
  menuDisplayMode,
  onClick,
  profileRef,
  onProfileMouseEnter,
  onProfileMouseLeave,
  showTrailingDivider = true,
}: UserItemProps) {
  const hasAnchoredMenu = !!menuItems?.length;

  // 메뉴를 더보기 버튼에 직접 감싸서, 드롭다운이 셀 전체가 아닌 버튼 아래에 붙도록 한다.
  const renderMenuButton = () => {
    const button = (
      <IconButton
        variant="sm"
        icon={<Icon name="dotmenu" size={16} />}
        onClick={hasAnchoredMenu ? () => onMenuOpenChange?.(!menuOpen) : onMenuClick}
        aria-label="메뉴"
        aria-haspopup={hasAnchoredMenu ? "menu" : undefined}
        aria-expanded={hasAnchoredMenu ? menuOpen : undefined}
      />
    );

    if (!hasAnchoredMenu) return button;

    return (
      <ActionMenu
        items={menuItems!}
        open={menuOpen}
        onOpenChange={(next) => onMenuOpenChange?.(next)}
        displayMode={menuDisplayMode}
      >
        {button}
      </ActionMenu>
    );
  };

  // ------------------------------------------
  // default
  // ------------------------------------------
  if (type === "default") {
    return (
      <div className={clsx(styles.default, className)}>
        <div className={styles.defaultLeft}>
          {/* 클릭/커서/호버 영역을 프로필 이미지+닉네임으로 한정(빈 공간 오작동 방지) */}
          <div
            ref={profileRef}
            className={clsx(styles.defaultProfile, onClick && styles.defaultProfileClickable)}
            onClick={onClick}
            onMouseEnter={onProfileMouseEnter}
            onMouseLeave={onProfileMouseLeave}
          >
            <Avatar size="md" src={profileImage} alt="profile" />
            <span className={styles.defaultNickname}>{nickname}</span>
          </div>
        </div>
        {children && <div className={styles.defaultRight}>{children}</div>}
      </div>
    );
  }

  // ------------------------------------------
  // id
  // ------------------------------------------
  if (type === "id") {
    return (
      <div className={clsx(styles.id, className)} onClick={onProfileClick ? undefined : onClick}>
        <div className={styles.idLeft}>
          <div
            className={clsx(styles.idProfile, onProfileClick && styles.idProfileClickable)}
            onClick={onProfileClick}
            onKeyDown={
              onProfileClick
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onProfileClick();
                    }
                  }
                : undefined
            }
            role={onProfileClick ? "button" : undefined}
            tabIndex={onProfileClick ? 0 : undefined}
          >
            <Avatar size="md" src={profileImage} alt="profile" />
            <div className={styles.idInfo}>
              <span className={styles.idNickname}>{nickname}</span>
              {userId && <span className={styles.idUserId}>@{userId}</span>}
            </div>
          </div>
        </div>
        {children && <div className={styles.idRight}>{children}</div>}
      </div>
    );
  }

  // ------------------------------------------
  // iconId
  // ------------------------------------------
  if (type === "iconId") {
    return (
      <div className={clsx(styles.id, className)} onClick={onClick}>
        <div className={styles.idLeft}>
          <Avatar size="md" src={profileImage} alt="profile" />
          <div className={styles.idInfo}>
            <span className={styles.idNickname}>{nickname}</span>
            {userId && <span className={styles.idUserId}>@{userId}</span>}
          </div>
        </div>
        {children && <div className={styles.idRight}>{children}</div>}
      </div>
    );
  }

  // ------------------------------------------
  // radio
  // ------------------------------------------
  if (type === "radio") {
    return (
      <div className={clsx(styles.radio, className)} onClick={onClick}>
        <div className={styles.radioLeft}>
          <Avatar size="md" src={profileImage} alt="profile" />
          <div className={styles.idInfo}>
            <span className={styles.idNickname}>{nickname}</span>
            {userId && <span className={styles.idUserId}>@{userId}</span>}
          </div>
        </div>
        <RadioButton selected={selected} />
      </div>
    );
  }

  // ------------------------------------------
  // follow
  // ------------------------------------------
  if (type === "follow") {
    return (
      <div className={clsx(styles.follow, className)}>
        <div className={styles.followLeft}>
          {/* 클릭/커서 영역을 프로필 이미지+닉네임으로 한정(빈 공간 오작동 방지) */}
          <div
            className={clsx(styles.followProfile, onClick && styles.followProfileClickable)}
            onClick={onClick}
            onKeyDown={
              onClick
                ? (e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      onClick();
                    }
                  }
                : undefined
            }
            role={onClick ? "link" : undefined}
            tabIndex={onClick ? 0 : undefined}
          >
            <Avatar size="md" src={profileImage} alt="profile" />
            <div className={styles.followInfo}>
              <span className={clsx(styles.followNickname, nicknameClassName)}>{nickname}</span>
              <UserInfo
                type="follow"
                followerCount={followerCount}
                showFollowing={!!followingCount}
                followingCount={followingCount}
              />
            </div>
          </div>
        </div>
        {children && <div className={styles.followRight}>{children}</div>}
      </div>
    );
  }

  // ------------------------------------------
  // notification
  // ------------------------------------------
  if (type === "notification") {
    return (
      <div className={clsx(styles.notification, className)}>
        <div className={styles.notificationLeft} onClick={onClick}>
          <div className={styles.notificationContent}>
            {category && (
              <span
                className={clsx(
                  styles.notificationCategory,
                  read && styles.notificationCategoryRead,
                )}
              >
                {category}
              </span>
            )}
            {message && (
              <span
                className={clsx(
                  styles.notificationMessage,
                  read && styles.notificationMessageRead,
                )}
              >
                {message}
              </span>
            )}
          </div>
          {time && <span className={styles.notificationTime}>{time}</span>}
        </div>
        <IconButton
          variant="sm"
          icon={<Icon name="x" size={16} />}
          onClick={onClose}
          aria-label="알림 삭제"
        />
      </div>
    );
  }

  // ------------------------------------------
  // link
  // ------------------------------------------
  if (type === "link") {
    return (
      <div className={clsx(styles.link, className)} onClick={onClick}>
        <div className={styles.linkLeft}>
          {brandIcon && <div className={styles.linkBrandIcon}>{brandIcon}</div>}
          <div className={styles.linkInfo}>
            {siteName && <span className={styles.linkSiteName}>{siteName}</span>}
            {url && <span className={styles.linkUrl}>{url}</span>}
          </div>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // linkMain
  // ------------------------------------------
  if (type === "linkMain") {
    return (
      <div className={clsx(styles.linkMain, className)} onClick={onClick}>
        {brandIcon && <div className={styles.linkMainBrandIcon}>{brandIcon}</div>}
        {siteName && <span className={styles.linkMainSiteName}>{siteName}</span>}
      </div>
    );
  }

  // ------------------------------------------
  // bookMark
  // ------------------------------------------
  if (type === "bookMark") {
    return (
      <div className={clsx(styles.bookMark, className)} onClick={onClick}>
        <div className={styles.bookMarkLeft}>
          <div className={styles.bookMarkPost}>
            <div className={styles.bookMarkHeader}>
              {showTag && tag && <span className={styles.tagAssistive}>{tag}</span>}
              <span className={styles.bookMarkGalleryIcon}>
                <Icon name="gallery" size={16} color="gray-subtle" />
              </span>
              <span className={styles.bookMarkTitle}>{postTitle}</span>
              {commentCount !== undefined && commentCount > 0 && (
                <NumberBadge count={commentCount} variant="outline" />
              )}
            </div>
            {body && <p className={styles.bookMarkBody}>{body}</p>}
          </div>
          <UserInfo
            type="default"
            nickname={nickname}
            showHeart={!!heartCount}
            heartCount={heartCount}
            showView={!!viewCount}
            viewCount={viewCount}
            showTime={!!timeCount}
            timeCount={timeCount}
          />
        </div>
        {showBookmark && (
          <Bookmark
            active={bookmarkActive}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onBookmarkClick?.();
            }}
          />
        )}
        <div className={styles.bookMarkDivider}>
          <Divider />
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // communityTitle
  // ------------------------------------------
  if (type === "communityTitle") {
    return (
      <div className={clsx(styles.communityTitle, className)} onClick={onClick}>
        <div className={styles.communityTitlePost}>
          <div className={styles.communityTitleHeader}>
            {showTag && tag && <span className={styles.tagAssistive}>{tag}</span>}
            <span className={styles.communityTitleText}>{postTitle}</span>
            {commentCount !== undefined && commentCount > 0 && (
              <NumberBadge count={commentCount} variant="outline" />
            )}
          </div>
          {body && <p className={styles.communityTitleBody}>{body}</p>}
        </div>
        <UserInfo
          type="default"
          className={styles.communityTitleUserInfo}
          nickname={nickname}
          showHeart={!!heartCount}
          heartCount={heartCount}
          showView={!!viewCount}
          viewCount={viewCount}
          showTime={!!timeCount}
          timeCount={timeCount}
        />
        <div className={styles.communityTitleDivider}>
          <Divider />
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // title
  // ------------------------------------------
  if (type === "title") {
    return (
      <div className={clsx(styles.title, className)} onClick={onClick}>
        <div className={styles.titleHeader}>
          {showTag && tag && <span className={styles.tagPrimary}>{tag}</span>}
          <span className={styles.titleText}>{postTitle}</span>
        </div>
        <UserInfo
          type="community"
          nickname={nickname}
          showHeart={!!heartCount}
          heartCount={heartCount}
          showView={!!viewCount}
          viewCount={viewCount}
          showTime={!!timeCount}
          timeCount={timeCount}
          showChatting={!!chattingCount}
          chattingCount={chattingCount}
        />
        {showTrailingDivider && (
          <div className={styles.titleDivider}>
            <Divider />
          </div>
        )}
      </div>
    );
  }

  // ------------------------------------------
  // image
  // ------------------------------------------
  if (type === "image") {
    return (
      <div className={clsx(styles.image, className)} onClick={onClick}>
        {thumbnailUrl && (
          <ResponsiveImage
            src={thumbnailUrl}
            alt=""
            className={styles.imageThumbnail}
            mobileSize={300}
            desktopSize={300}
          />
        )}
        <div className={styles.imageRight}>
          <span className={styles.imageTitle}>{postTitle}</span>
          <UserInfo
            type="community"
            nickname={nickname}
            showHeart={!!heartCount}
            heartCount={heartCount}
            showView={!!viewCount}
            viewCount={viewCount}
            showTime={!!timeCount}
            timeCount={timeCount}
            showChatting={!!chattingCount}
            chattingCount={chattingCount}
          />
        </div>
        {showTrailingDivider && (
          <div className={styles.imageDivider}>
            <Divider />
          </div>
        )}
      </div>
    );
  }

  // ------------------------------------------
  // comment
  // ------------------------------------------
  if (type === "comment") {
    return (
      <div className={clsx(styles.comment, className)}>
        <div className={styles.commentContainer}>
          <div className={styles.commentHeader}>
            <div
              className={clsx(styles.commentHeaderLeft, onProfileClick && styles.headerLeftClickable)}
              onClick={onProfileClick}
            >
              <Avatar size="md" src={profileImage} alt="profile" />
              <UserInfo
                type="comment"
                nickname={nickname}
                showTag={isAuthor}
                showTime={!!timeCount}
                timeCount={timeCount}
              />
            </div>
            {renderMenuButton()}
          </div>
          {commentText && (
            <p className={clsx(styles.commentContent, styles.commentContentMd)}>{commentText}</p>
          )}
        </div>
        <div className={clsx(styles.commentActions, styles.commentActionsMd)}>
          <button
            type="button"
            className={clsx(styles.commentActionBtn, isLiked && styles.commentActionBtnActive)}
            onClick={onLikeClick}
          >
            <Icon
              name={isLiked ? "heart-fill" : "heart"}
              size={16}
              color={isLiked ? undefined : "gray-subtle"}
            />
            {likeCount}
          </button>
          <button type="button" className={styles.commentActionBtn} onClick={onReplyClick}>
            <Icon name="chat-round" size={16} color="gray-subtle" />
            답글달기
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // commentxs
  // ------------------------------------------
  if (type === "commentxs") {
    return (
      <div className={clsx(styles.comment, className)}>
        <div className={styles.commentContainer}>
          <div className={styles.commentHeader}>
            <div
              className={clsx(styles.commentHeaderLeft, onProfileClick && styles.headerLeftClickable)}
              onClick={onProfileClick}
            >
              <Avatar size="xs" src={profileImage} alt="profile" />
              <UserInfo
                type="comment"
                nickname={nickname}
                showTag={isAuthor}
                showTime={!!timeCount}
                timeCount={timeCount}
              />
            </div>
            {renderMenuButton()}
          </div>
          {commentText && (
            <p className={clsx(styles.commentContent, styles.commentContentXs)}>{commentText}</p>
          )}
        </div>
        <div className={clsx(styles.commentActions, styles.commentActionsXs)}>
          <button
            type="button"
            className={clsx(styles.commentActionBtn, isLiked && styles.commentActionBtnActive)}
            onClick={onLikeClick}
          >
            <Icon
              name={isLiked ? "heart-fill" : "heart"}
              size={16}
              color={isLiked ? undefined : "gray-subtle"}
            />
            {likeCount}
          </button>
          <button type="button" className={styles.commentActionBtn} onClick={onReplyClick}>
            <Icon name="chat-round" size={16} color="gray-subtle" />
            답글달기
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // commentPlus
  // ------------------------------------------
  if (type === "commentPlus") {
    return (
      <div className={clsx(styles.commentPlus, styles.commentPlusMd, className)}>
        <div className={styles.commentContainer}>
          <div className={styles.commentPlusHeader}>
            <div
              className={clsx(styles.commentPlusHeaderLeft, onProfileClick && styles.headerLeftClickable)}
              onClick={onProfileClick}
            >
              <Icon name="reply-branch" size={12} color="gray-subtler" />
              <Avatar size="xs" src={profileImage} alt="profile" />
              <UserInfo
                type="comment"
                nickname={nickname}
                showTag={isAuthor}
                showTime={!!timeCount}
                timeCount={timeCount}
              />
            </div>
            {renderMenuButton()}
          </div>
          <p className={styles.commentPlusContent}>
            {mentionName && <span className={styles.commentPlusMention}>@{mentionName} </span>}
            {commentText}
          </p>
        </div>
        <div className={styles.commentPlusActions}>
          <button
            type="button"
            className={clsx(styles.commentActionBtn, isLiked && styles.commentActionBtnActive)}
            onClick={onLikeClick}
          >
            <Icon
              name={isLiked ? "heart-fill" : "heart"}
              size={16}
              color={isLiked ? undefined : "gray-subtle"}
            />
            {likeCount}
          </button>
          <button type="button" className={styles.commentActionBtn} onClick={onReplyClick}>
            <Icon name="chat-round" size={16} color="gray-subtle" />
            답글달기
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // commentPlusxs
  // ------------------------------------------
  if (type === "commentPlusxs") {
    return (
      <div className={clsx(styles.commentPlus, styles.commentPlusXs, className)}>
        <div className={styles.commentContainer}>
          <div className={styles.commentPlusHeader}>
            <div
              className={clsx(styles.commentPlusHeaderLeft, onProfileClick && styles.headerLeftClickable)}
              onClick={onProfileClick}
            >
              <Icon name="reply-branch" size={12} color="gray-subtler" />
              <Avatar size="xs" src={profileImage} alt="profile" />
              <UserInfo
                type="comment"
                nickname={nickname}
                showTag={isAuthor}
                showTime={!!timeCount}
                timeCount={timeCount}
              />
            </div>
            {renderMenuButton()}
          </div>
          <p className={styles.commentPlusContent}>
            {mentionName && <span className={styles.commentPlusMention}>@{mentionName} </span>}
            {commentText}
          </p>
        </div>
        <div className={styles.commentPlusActions}>
          <button
            type="button"
            className={clsx(styles.commentActionBtn, isLiked && styles.commentActionBtnActive)}
            onClick={onLikeClick}
          >
            <Icon
              name={isLiked ? "heart-fill" : "heart"}
              size={16}
              color={isLiked ? undefined : "gray-subtle"}
            />
            {likeCount}
          </button>
          <button type="button" className={styles.commentActionBtn} onClick={onReplyClick}>
            <Icon name="chat-round" size={16} color="gray-subtle" />
            답글달기
          </button>
        </div>
      </div>
    );
  }

  // ------------------------------------------
  // commentDeleted
  // ------------------------------------------
  if (type === "commentDeleted") {
    return (
      <div className={clsx(styles.commentDeleted, className)}>
        <span className={styles.commentDeletedText}>삭제된 댓글입니다.</span>
      </div>
    );
  }

  return null;
}
