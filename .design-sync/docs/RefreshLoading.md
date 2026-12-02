8개의 막대가 도는 스피너입니다. 작업이 진행 중이라는 것을 보여 줍니다.

## 언제 쓰나요

- 새로고침이나 업로드처럼 기다리는 동안 보여 줄 스피너가 필요할 때 씁니다.
- 막대가 8단계로 끊어서 돕니다. 머리 쪽은 진하고 꼬리 쪽은 옅은 그라데이션입니다.
- 크기를 `size`로 바꿀 수 있습니다. 작은 영역에는 기본 24px, 화면 중앙의 큰 로딩에는 40px을 쓰세요.
- 제목과 설명이 붙은 카드가 필요하면 `PageLoading`을 쓰세요.
- 사용자가 당기는 동안 보이는 표시는 `RefreshDragging`을 쓰세요.

## 변형

- `type`: `"basic"`(기본, 회색 그라데이션), `"dark"`(흰색 그라데이션)
- `size`: 스피너 한 변의 길이(px)입니다. 기본은 `24`입니다.

## 예시

```jsx
const { RefreshLoading } = window.GrimityDS;

function CenteredSpinner() {
  return (
    <div style={{ display: "flex", justifyContent: "center", padding: "var(--spacing-40)" }}>
      <RefreshLoading size={40} />
    </div>
  );
}
```

```jsx
const { RefreshLoading } = window.GrimityDS;

function OnDarkBackground() {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        padding: "var(--spacing-24)",
        background: "var(--bg-black)",
      }}
    >
      <RefreshLoading type="dark" size={32} />
    </div>
  );
}
```

## 주의

- 어두운 배경 위에서는 `type="dark"`를 쓰세요. `"basic"`은 회색이라 검정 바탕에서 잘 안 보입니다.
- 스크린 리더에는 `로딩 중`으로 읽힙니다.
