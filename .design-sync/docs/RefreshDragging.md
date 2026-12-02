당겨서 새로고침할 때 보여 주는 스피너입니다. 크기가 24px로 고정입니다.

## 언제 쓰나요

- 화면을 아래로 당기는 동안 새로고침이 시작되려 한다는 것을 보여 줄 때 씁니다.
- 막대 8개가 차례로 깜빡입니다.
- 크기를 바꿔야 하거나 실제 로딩 중인 상태에는 `RefreshLoading`을 쓰세요.
- 제목과 설명이 붙은 카드가 필요하면 `PageLoading`을 쓰세요.

## 변형

- `type`: `"basic"`(기본, 진한 회색 막대), `"dark"`(흰 막대)

## 예시

```jsx
const { RefreshDragging } = window.GrimityDS;

function PullHint() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "var(--spacing-16)" }}>
      <RefreshDragging />
    </div>
  );
}
```

```jsx
const { RefreshDragging } = window.GrimityDS;

function PullHintOnDark() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "var(--spacing-16)",
        background: "var(--bg-black)",
      }}
    >
      <RefreshDragging type="dark" />
    </div>
  );
}
```

## 주의

- 어두운 배경 위에서는 `type="dark"`를 쓰세요. `"basic"`은 어두운 바탕에서 잘 안 보입니다.
- `size` prop이 없습니다.
- 스크린 리더에는 `로딩 중`으로 읽힙니다.
