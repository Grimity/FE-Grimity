알림이나 댓글의 개수를 보여 주는 숫자 배지입니다. 혼자 놓고 쓰는 컴포넌트입니다.

## 언제 쓰나요

- 읽지 않은 알림 수, 댓글 수처럼 개수를 작은 알약으로 보여 줄 때 씁니다.
- 99를 넘으면 `99+`로 표시됩니다.
- 개수 없이 신호만 주면 될 때는 `DotBadge`를 쓰세요.
- 다른 요소 위에 겹쳐 붙는 기능은 없습니다. 위치는 부모의 레이아웃으로 잡으세요.

## 변형

- `count`: 보여 줄 숫자입니다. 꼭 넘겨야 합니다.
- `variant`: `"solid"`(기본, 빨간 배경에 흰 글자), `"outline"`(흰 배경에 옅은 테두리와 빨간 글자), `"text"`(흰 배경에 진한 글자)

## 예시

```jsx
const { NumberBadge } = window.GrimityDS;

function PostTitle() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)" }}>
      <span style={{ color: "var(--text-gray-bold)", fontSize: "var(--font-size-md)" }}>
        오늘 그린 고양이
      </span>
      <NumberBadge count={12} variant="outline" />
    </div>
  );
}
```

```jsx
const { NumberBadge } = window.GrimityDS;

function UnreadCounts() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
      <NumberBadge count={5} />
      <NumberBadge count={128} />
    </div>
  );
}
```

## 주의

- 스크린 리더에는 `N개 알림`으로 읽힙니다. 댓글 수처럼 알림이 아닌 개수에도 같은 문구가 붙습니다.
- 높이는 20px로 고정이고 글자 크기를 바꿀 수 없습니다.
