엄지 아이콘 토글입니다. 게시판 글의 좋아요에 씁니다.

## 언제 쓰나요

- 게시판 글 상세처럼 글이나 댓글에 좋아요를 누르는 곳에 씁니다. 켜지면 초록색(`--icon-primary-normal`)이 됩니다.
- 그림(피드)의 좋아요는 하트 모양 `Heart`를 쓰세요. 켜지면 빨간색이 됩니다.
- 저장이나 북마크는 `Bookmark`를 쓰세요.
- 숫자는 컴포넌트에 없습니다. 옆에 직접 배치하세요.

## 변형

- `active`: 눌린 상태입니다. 켜지면 채워진 `like-fill` 아이콘이 되고 한 번 커졌다 돌아오는 애니메이션이 나옵니다. 기본은 꺼짐입니다.
- `variant`: `"default"`(꺼진 상태가 옅은 회색, 기본), `"black"`(꺼진 상태가 진한 회색)
- `onClick`: 상태를 직접 바꿔 주는 제어형입니다. `active`를 상태로 관리하세요.
- 버튼의 다른 HTML 속성(`aria-label`, `disabled`, `id`, `style` 등)도 그대로 전달됩니다.

## 예시

```jsx
const { Like, Icon } = window.GrimityDS;

function PostReaction() {
  const [liked, setLiked] = React.useState(false);
  const count = 24 + (liked ? 1 : 0);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-16)", color: "var(--text-gray-bold)" }}>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-4)" }}>
        <Like
          active={liked}
          variant="black"
          aria-label={liked ? "좋아요 취소" : "좋아요"}
          onClick={() => setLiked(!liked)}
        />
        {count}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-4)" }}>
        <Icon name="chat-round" size={24} color="gray-bold" />8
      </div>
    </div>
  );
}
```

## 주의

- 아이콘 크기는 24px로 고정입니다. `size` prop은 없습니다.
- 아이콘 버튼이라 `aria-label`을 꼭 넘기세요.
