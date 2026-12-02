하트 아이콘 토글입니다. 그림(피드)을 좋아요 할 때 씁니다.

## 언제 쓰나요

- 그림 상세 화면처럼 피드에 좋아요를 누르는 곳에 씁니다. 켜지면 빨간색(`--status-negative`)이 됩니다.
- 게시판 글의 좋아요는 엄지 모양 `Like`를 쓰세요. 켜지면 초록색이 됩니다.
- 저장이나 북마크는 `Bookmark`를 쓰세요.
- 숫자는 컴포넌트에 없습니다. 옆에 직접 배치하세요.

## 변형

- `active`: 눌린 상태입니다. 켜지면 채워진 `heart-fill` 아이콘이 되고 한 번 커졌다 돌아오는 애니메이션이 나옵니다. 기본은 꺼짐입니다.
- `variant`: `"default"`(꺼진 상태가 옅은 회색, 기본), `"black"`(꺼진 상태가 진한 회색). 켜진 상태는 둘 다 빨간색입니다.
- `onClick`: 상태를 직접 바꿔 주는 제어형입니다. `active`를 상태로 관리하세요.
- 버튼의 다른 HTML 속성(`aria-label`, `disabled`, `id`, `style` 등)도 그대로 전달됩니다.

## 예시

```jsx
const { Heart } = window.GrimityDS;

function FeedLike() {
  const [liked, setLiked] = React.useState(false);
  const [count, setCount] = React.useState(12);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-4)", color: "var(--text-gray-bold)" }}>
      <Heart
        active={liked}
        variant="black"
        aria-label={liked ? "좋아요 취소" : "좋아요"}
        onClick={() => {
          setLiked(!liked);
          setCount(liked ? count - 1 : count + 1);
        }}
      />
      {count}
    </div>
  );
}
```

## 주의

- 아이콘 크기는 24px로 고정입니다. `size` prop은 없습니다.
- 아이콘 버튼이라 `aria-label`을 꼭 넘기세요.
