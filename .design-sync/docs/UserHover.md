작가 이름에 마우스를 올렸을 때 뜨는 프로필 미리보기 카드입니다. 배너, 아바타, 닉네임, 소개글, 버튼이 한 묶음입니다.

## 언제 쓰나요

- 피드나 댓글의 작성자 위에 띄우는 팝오버 안에서 씁니다.
- 목록에 늘어놓는 사용자 카드는 `UserCard`를 쓰세요.
- 카드 자체는 위치를 잡지 않습니다. 띄울 위치는 부모에서 정하세요.

## 변형

- 너비는 280px로 고정됩니다. 배너 높이는 140px입니다.
- `nickname`: 필수입니다.
- `bannerUrl`: 없으면 기본 배너가 나옵니다.
- `avatarUrl`: 없으면 프로필 아이콘이 나옵니다.
- `content`: 소개글입니다. 없으면 줄 자체가 사라집니다.
- `isFollowing`: 기본은 `false`입니다. `false`면 가득 찬 `팔로우` 버튼 하나가 나오고 `onFollowClick`이 호출됩니다.
- `isFollowing={true}`: `메시지 보내기`(검정 버튼)와 `팔로잉 중`(테두리 버튼)이 나란히 나옵니다. 각각 `onMessageClick`, `onFollowClick`이 호출됩니다.
- 상태를 스스로 바꾸지 않습니다. 팔로우 상태는 부모가 관리하세요.

## 예시

```jsx
const { UserHover } = window.GrimityDS;

function AuthorPopover() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-16)", alignItems: "flex-start" }}>
      <UserHover
        bannerUrl="https://picsum.photos/id/1018/800/400"
        avatarUrl="https://picsum.photos/id/64/400/400"
        nickname="모모"
        content="수채화와 일러스트를 그립니다."
        onFollowClick={() => {}}
      />
      <UserHover
        bannerUrl="https://picsum.photos/id/1015/800/400"
        avatarUrl="https://picsum.photos/id/65/400/400"
        nickname="하루"
        isFollowing
        onFollowClick={() => {}}
        onMessageClick={() => {}}
      />
    </div>
  );
}
```

## 주의

- 카드에 테두리와 그림자가 이미 있습니다. 부모에서 또 감싸지 마세요.
