영역을 나누는 얇은 선입니다. 가로선과 세로선, 굵은 구분 띠를 지원합니다.

## 언제 쓰나요

- 목록 항목 사이, 섹션 사이를 나눌 때 씁니다.
- 한 줄에 놓인 요소들 사이를 세로선으로 나눌 때 씁니다.
- 화면 전체 구획을 크게 나눌 때는 `size="bold"` 띠를 쓰세요.

## 변형

- `size`: `"normal"`(가로선, 높이 1px, 기본), `"bold"`(가로 띠, 높이 12px), `"vertical"`(세로선, 너비 1px)
- `variant`: `"primary"`(회색 선, 기본), `"secondary"`(옅은 회색 선), `"brand"`(브랜드 초록 선)
- 가로 방향 두 종류는 부모 너비를 가득 채웁니다.
- `"vertical"`은 높이를 부모의 높이에 맞춰 늘립니다. 부모가 `display: flex`일 때 쓰세요.

## 예시

```jsx
const { Divider } = window.GrimityDS;

function SectionList() {
  return (
    <div style={{ width: 320, fontFamily: "var(--font-family-primary)", color: "var(--text-gray-bold)", fontSize: "var(--font-size-md)", lineHeight: "var(--line-height-md)" }}>
      <p style={{ margin: "var(--spacing-12) 0" }}>공지사항</p>
      <Divider variant="secondary" />
      <p style={{ margin: "var(--spacing-12) 0" }}>자주 묻는 질문</p>
      <Divider size="bold" variant="secondary" />
      <p style={{ margin: "var(--spacing-12) 0" }}>문의하기</p>
    </div>
  );
}
```

```jsx
const { Divider } = window.GrimityDS;

function Toolbar() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-12)", height: 20, fontFamily: "var(--font-family-primary)", fontSize: "var(--font-size-sm)", color: "var(--text-gray-normal)" }}>
      <span>좋아요</span>
      <Divider size="vertical" variant="secondary" />
      <span>댓글</span>
    </div>
  );
}
```

## 주의

- 화면 읽기 도구에서는 숨겨지는 장식 요소입니다. 의미 있는 구분이면 제목 같은 글자를 함께 두세요.
