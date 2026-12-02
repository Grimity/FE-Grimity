`1 / 10`처럼 현재 위치를 보여주는 반투명 검정 알약입니다. 이미지 슬라이드 위에 얹어 씁니다.

## 언제 쓰나요

- 여러 장짜리 그림 슬라이드에서 지금 몇 번째인지 알릴 때 씁니다. 앱은 피드 카드 이미지의 한쪽 구석에 얹습니다.
- 번호로 이동하는 목록 페이지는 `Navigation`을 쓰세요.
- 숫자만 있는 알림 표시는 `NumberBadge`를 쓰세요.

## 변형

- `current`: 현재 번호입니다. 필수입니다.
- `total`: 전체 개수입니다. 필수입니다.
- `size`: `"md"`(기본)는 12px 글자, `"lg"`는 16px 글자입니다.

## 예시

```jsx
const { Counter } = window.GrimityDS;

function SlideCounter() {
  const [index, setIndex] = React.useState(0);
  const total = 5;
  return (
    <div
      onClick={() => setIndex((i) => (i + 1) % total)}
      style={{ position: "relative", width: 240, height: 180, borderRadius: "var(--radius-md)", background: "var(--surface-primary-normal)", cursor: "pointer" }}
    >
      <div style={{ position: "absolute", right: "var(--spacing-8)", bottom: "var(--spacing-8)" }}>
        <Counter current={index + 1} total={total} size="lg" />
      </div>
    </div>
  );
}
```

## 주의

- 배경은 반투명 검정이고 글자는 흰색입니다. 이미지 위에 얹는 용도입니다.
- 위치는 정해져 있지 않습니다. 부모에서 `position: absolute`로 직접 놓으세요.
