짧은 상태나 분류를 알약 모양으로 보여 주는 라벨입니다. 눌리지 않고 보여 주기만 합니다.

## 언제 쓰나요

- 게시글의 `공지`, `신규` 같은 분류 표시에 씁니다.
- 숫자나 알림 점은 `NumberBadge`, `DotBadge`를 쓰세요.

## 변형

- `variant`: `"primary"`(초록 계열, 기본), `"assistive"`(회색 계열)
- `size`: `"xl"`(높이 24px, 기본), `"md"`(높이 22px)
- `children`: 안에 들어갈 글자입니다. 한 줄로 이어집니다.
- `id`, `style`도 받습니다.

## 예시

```jsx
const { Chip } = window.GrimityDS;

function PostMeta() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)", fontFamily: "var(--font-family-primary)" }}>
      <Chip variant="primary" size="md">공지</Chip>
      <Chip variant="assistive" size="md">자유</Chip>
      <span style={{ fontSize: "var(--font-size-md)", color: "var(--text-gray-bold)", lineHeight: "var(--line-height-md)" }}>
        이번 달 이벤트 안내
      </span>
    </div>
  );
}
```

```jsx
const { Chip } = window.GrimityDS;

function BoardHeader() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
      <Chip variant="primary">신규</Chip>
      <Chip variant="assistive">질문</Chip>
    </div>
  );
}
```

## 주의

- 두 변형은 글자 두께가 다릅니다. `primary`는 가벼운 12px, `assistive`는 조금 더 굵은 12px입니다.
- 버튼이 아닙니다. 클릭 동작을 붙이지 마세요.
