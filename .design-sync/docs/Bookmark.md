북마크 아이콘 토글입니다. 사용자나 콘텐츠를 저장해 두는 동작에 씁니다.

## 언제 쓰나요

- 목록의 사용자 줄 끝처럼 저장, 북마크를 켜고 끄는 곳에 씁니다. 켜지면 초록색(`--icon-primary-normal`)이 됩니다.
- 그림 좋아요는 `Heart`, 게시판 글 좋아요는 `Like`를 쓰세요.
- 목록 줄 안에서 누를 때 줄 전체의 클릭이 같이 일어나면 `onClick`에서 `e.stopPropagation()`을 부르세요.

## 변형

- `active`: 눌린 상태입니다. 켜지면 채워진 `bookmark-fill` 아이콘이 되고 한 번 커졌다 돌아오는 애니메이션이 나옵니다. 기본은 꺼짐입니다.
- `variant`: `"default"`(꺼진 상태가 옅은 회색, 기본), `"black"`(꺼진 상태가 진한 회색)
- `onClick`: 상태를 직접 바꿔 주는 제어형입니다. `active`를 상태로 관리하세요.
- 버튼의 다른 HTML 속성(`aria-label`, `disabled`, `id`, `style` 등)도 그대로 전달됩니다.

## 예시

```jsx
const { Bookmark } = window.GrimityDS;

function SaveButton() {
  const [saved, setSaved] = React.useState(false);
  return (
    <Bookmark
      active={saved}
      aria-label={saved ? "북마크 해제" : "북마크"}
      onClick={() => setSaved(!saved)}
    />
  );
}
```

```jsx
const { Bookmark } = window.GrimityDS;

function BookmarkRow() {
  const [saved, setSaved] = React.useState(true);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 280, color: "var(--text-gray-bold)" }}>
      <span>그리미</span>
      <Bookmark
        active={saved}
        variant="black"
        aria-label="북마크"
        onClick={(e) => {
          e.stopPropagation();
          setSaved(!saved);
        }}
      />
    </div>
  );
}
```

## 주의

- 아이콘 크기는 24px로 고정입니다. `size` prop은 없습니다.
- 아이콘 버튼이라 `aria-label`을 꼭 넘기세요.
