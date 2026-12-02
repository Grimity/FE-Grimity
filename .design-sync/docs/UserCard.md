사용자 한 명을 소개하는 카드입니다. 변형 세 가지 중 하나를 `variant`로 고릅니다.

## 언제 쓰나요

- 인기 작가 목록처럼 닉네임, 팔로워 수, 팔로우 버튼, 대표 그림을 함께 보여 줄 때는 기본 변형을 씁니다.
- 검색 결과처럼 배너와 소개글까지 보여 줄 때는 `variant="search"`를 씁니다.
- 태그 화면에서 배경 이미지 위에 글자를 얹을 때는 `variant="tagView"`를 씁니다.
- 마우스를 올렸을 때 뜨는 프로필 카드는 `UserHover`를 쓰세요.

## 변형

- 기본(`variant` 생략 또는 `"default"`): `nickname`이 필수입니다. `avatarUrl`, `followerCount`(기본 0), `followingCount`, `isFollowing`, `onFollowClick`, `images`를 받습니다. `followingCount`를 넘겼을 때만 팔로잉 수가 나옵니다.
- `images`: 최대 3개의 `{ url, isLiked, onLikeClick }` 배열입니다. `url`과 `onLikeClick`이 모두 있을 때만 하트 버튼이 나옵니다.
- `"search"`: `nickname`과 `content`에 요소도 넣을 수 있습니다. `bannerUrl`이 없으면 기본 배너가 나옵니다. 소개글은 두 줄까지 보입니다.
- `"tagView"`: `bannerUrl`과 `tagText`만 씁니다. 너비 180px, 높이 240px로 고정됩니다. 배너가 없으면 기본 이미지가 나옵니다.
- `isFollowing`: 넘기면 부모가 관리하고, 넘기지 않으면 버튼을 누를 때 카드가 스스로 `팔로우`와 `팔로잉`을 바꿉니다.
- `onClick`: 카드 전체를 누를 수 있게 합니다. 팔로우와 하트 버튼 클릭은 카드로 번지지 않습니다.

## 예시

```jsx
const { UserCard } = window.GrimityDS;

function PopularUsers() {
  return (
    <div style={{ width: 360 }}>
      <UserCard
        avatarUrl="https://picsum.photos/id/64/400/400"
        nickname="모모"
        followerCount={1280}
        followingCount={64}
        images={[
          { url: "https://picsum.photos/id/1011/400/400", onLikeClick: () => {} },
          { url: "https://picsum.photos/id/1025/400/400", isLiked: true, onLikeClick: () => {} },
        ]}
        onFollowClick={() => {}}
      />
    </div>
  );
}
```

```jsx
const { UserCard } = window.GrimityDS;

function SearchResult() {
  return (
    <div style={{ width: 360 }}>
      <UserCard
        variant="search"
        avatarUrl="https://picsum.photos/id/64/400/400"
        bannerUrl="https://picsum.photos/id/1018/800/200"
        nickname="하루"
        followerCount={342}
        isFollowing
        content="수채화를 그립니다."
      />
    </div>
  );
}
```

## 주의

- 변형마다 받는 props가 다릅니다. 아래 타입을 보고 맞는 props만 넘기세요.
- 기본과 `"search"`에서 `avatarUrl`이 없으면 프로필 아이콘이 나옵니다.
