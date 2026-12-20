import clsx from "clsx";
import SolidButton from "@/components/common/Button/SolidButton/SolidButton";
import OutlinedButton from "@/components/common/Button/OutlinedButton/OutlinedButton";
import ResponsiveImage from "@/components/ResponsiveImage/ResponsiveImage";
import UserAvatar from "@/components/common/Avatar/UserAvatar/UserAvatar";
import Thumbnail from "@/components/common/Thumbnail/Thumbnail";
import styles from "./UserHover.module.scss";
import type { UserHoverProps } from "./UserHover.types";

export default function UserHover({
  isFollowing = false,
  bannerUrl,
  avatarUrl,
  nickname,
  content,
  onFollowClick,
  onMessageClick,
  className,
}: UserHoverProps) {
  return (
    <div className={clsx(styles.userHover, className)}>
      <div className={styles.banner}>
        {bannerUrl ? <ResponsiveImage
          src={bannerUrl}
          alt=""
          className={styles.bannerImage}
          mobileSize={600}
          desktopSize={1200}
        /> : <Thumbnail alt="" ratio="2/1" />}
      </div>

      <div className={styles.body}>
        <div className={styles.avatarWrap}>
          <div className={styles.avatar}>
            <UserAvatar
              avatarUrl={avatarUrl}
              nickname={nickname}
              imageClassName={styles.avatarImage}
              mobileSize={300}
              desktopSize={300}
              fallbackIconSize={64}
            />
          </div>
        </div>

        <div className={styles.bio}>
          <p className={styles.nickname}>{nickname}</p>

          {content && (
            <p className={styles.content}>{content}</p>
          )}

          <div className={styles.actions}>
            {isFollowing ? (
              <>
                <SolidButton size="regular" className={styles.actionBtn} onClick={onMessageClick}>
                  메시지 보내기
                </SolidButton>
                <OutlinedButton size="regular" className={styles.actionBtn} onClick={onFollowClick}>
                  팔로잉 중
                </OutlinedButton>
              </>
            ) : (
              <SolidButton size="regular" className={styles.actionFull} onClick={onFollowClick}>
                팔로우
              </SolidButton>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
