import * as React from "react";
import { UserCard } from "@grimity/gds-web";

function DefaultWrapper() {
  const [isFollowing, setIsFollowing] = React.useState(false);
  return (
    <div style={{ width: "320px" }}>
      <UserCard
        variant="default"
        nickname="Nickname"
        followerCount={123}
        followingCount={32}
        images={[{}, {}, {}]}
        isFollowing={isFollowing}
        onFollowClick={() => setIsFollowing((prev: boolean) => !prev)}
      />
    </div>
  );
}

function SearchWrapper() {
  const [isFollowing, setIsFollowing] = React.useState(false);
  return (
    <UserCard
      variant="search"
      nickname="Nickname"
      followerCount={123}
      content="소개글 2줄이 노출됩니다. 내용이 길지 않을 경우 한줄만 차지하게 해주세요, 넘어가면 이렇게 처리해주세요."
      isFollowing={isFollowing}
      onFollowClick={() => setIsFollowing((prev: boolean) => !prev)}
    />
  );
}

export const Default = () => <DefaultWrapper />;

export const Search = () => <SearchWrapper />;

export const TagView = () => (
  <UserCard variant="tagView" nickname="Nickname" isFollowing={false} tagText="태그 내용 태그 내용태그 내용태그 내용태그 내용" />
);
