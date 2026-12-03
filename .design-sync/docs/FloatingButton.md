화면 위에 떠 있는 54px 원형 버튼입니다. 모바일에서 그림을 올리는 진입점으로 씁니다.

## 언제 쓰나요

- 모바일 화면 오른쪽 아래에 고정해 두는 주된 진입 동작 하나에 씁니다. 한 화면에 하나만 두세요.
- 툴바나 헤더 안의 아이콘 동작은 `IconButton`을 쓰세요.
- 글자가 있는 동작은 `SolidButton`을 쓰세요.

## 변형

- `icon`: 버튼 안의 아이콘입니다. 넘기지 않으면 흰색 `plus` 아이콘(24px)이 들어갑니다.
- `disabled`: 회색으로 바뀌고 누를 수 없습니다.
- `loading`: 아이콘 대신 스피너가 돌고 누를 수 없습니다.
- `aria-label`: 글자가 없으니 꼭 넘기세요. `aria-expanded`, `aria-haspopup`도 받습니다.

## 예시

```jsx
const { FloatingButton } = window.GrimityDS;

function UploadEntry() {
  return (
    <div style={{ position: "relative", height: 240, background: "var(--surface-base)" }}>
      <div style={{ position: "absolute", right: "var(--spacing-16)", bottom: "var(--spacing-16)" }}>
        <FloatingButton aria-label="그림 올리기" onClick={() => {}} />
      </div>
    </div>
  );
}
```

```jsx
const { FloatingButton, Icon } = window.GrimityDS;

function WriteEntry() {
  return <FloatingButton icon={<Icon name="pen" size={24} color="white" />} aria-label="글쓰기" />;
}
```

## 주의

- 버튼 자체에는 위치 설정이 없습니다. 고정 위치는 버튼을 감싼 요소에 `position`으로 주세요. `style` prop은 받지 않습니다.
- 배경은 `--surface-primary-normal` 초록이고 누르는 동안 검정으로 바뀝니다. 아이콘은 흰색을 쓰세요.
- `size`는 없습니다. 크기는 54px로 고정입니다.
