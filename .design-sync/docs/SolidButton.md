채워진 배경의 기본 버튼입니다. 화면에서 가장 중요한 동작 하나에 씁니다.

## 언제 쓰나요

- 저장, 업로드, 확인처럼 그 화면의 주된 동작에 씁니다. 한 영역에 하나만 두세요.
- 취소나 보조 동작은 `OutlinedButton`을 쓰세요.
- 글자만 있는 가벼운 동작은 `TextButton`, 아이콘만 있는 동작은 `IconButton`을 쓰세요.

## 변형

- `size`: `"large"`(높이 52px), `"regular"`(42px, 기본), `"small"`(32px)
- `iconLeft`, `iconRight`: 글자 옆에 아이콘을 붙입니다. 아이콘은 `<Icon size={16} />`를 넘기세요.
- `iconOnly`: 글자 없이 아이콘만 있는 정사각형 버튼이 됩니다. 이때는 `aria-label`을 꼭 넘기세요.
- `disabled`: 회색으로 바뀌고 누를 수 없습니다.
- `loading`: 글자 앞에 스피너가 돌고 누를 수 없습니다.
- `aria-expanded`, `aria-haspopup`: 메뉴나 팝업을 여는 버튼이면 넘기세요.

## 예시

```jsx
const { SolidButton, OutlinedButton, Icon } = window.GrimityDS;

function UploadActions() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
      <OutlinedButton size="large">취소</OutlinedButton>
      <SolidButton size="large" iconLeft={<Icon name="plus" size={16} />}>
        그림 올리기
      </SolidButton>
    </div>
  );
}
```

```jsx
const { SolidButton, Icon } = window.GrimityDS;

function SendButton() {
  return <SolidButton size="small" iconOnly={<Icon name="pen" size={16} />} aria-label="글쓰기" />;
}
```

## 주의

- 버튼 색은 `--surface-inverse` 배경에 `--text-inverse` 글자입니다. 라이트 테마에서는 검정 버튼, 다크 테마에서는 흰 버튼입니다. 브랜드 초록 버튼이 아닙니다.
- 버튼 너비는 글자에 맞춰집니다. `style` prop은 받지 않습니다.
