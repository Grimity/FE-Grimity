테두리만 있는 보조 버튼입니다. `SolidButton` 옆에서 취소나 보조 동작을 맡습니다.

## 언제 쓰나요

- 취소, 돌아가기, 글쓰기, 새 메시지처럼 주된 동작은 아닌 동작에 씁니다.
- 한 화면에 주된 동작이 있으면 그것은 `SolidButton`으로 두고, 이 버튼은 옆에 나란히 놓으세요.
- 글자만 있는 가벼운 동작은 `TextButton`, 아이콘만 있는 동작은 `IconButton`을 쓰세요.

## 변형

- `size`: `"large"`(높이 52px), `"regular"`(42px, 기본), `"small"`(32px)
- `iconLeft`, `iconRight`: 글자 옆에 아이콘을 붙입니다. 아이콘은 `<Icon size={16} />`를 넘기세요.
- `iconOnly`: 글자 없이 아이콘만 있는 정사각형 버튼이 됩니다. 이때는 `aria-label`을 꼭 넘기세요.
- `disabled`: 배경과 글자가 옅어지고 누를 수 없습니다.
- `loading`: 글자 앞에 스피너가 돌고 누를 수 없습니다.
- `aria-expanded`, `aria-haspopup`: 메뉴나 팝업을 여는 버튼이면 넘기세요.

## 예시

```jsx
const { OutlinedButton, SolidButton } = window.GrimityDS;

function EditActions() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
      <OutlinedButton size="large">취소</OutlinedButton>
      <SolidButton size="large">저장</SolidButton>
    </div>
  );
}
```

```jsx
const { OutlinedButton, Icon } = window.GrimityDS;

function MessageHeader() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)" }}>
      <OutlinedButton size="small">새 메시지</OutlinedButton>
      <OutlinedButton size="small" iconOnly={<Icon name="settings" size={16} />} aria-label="설정" />
    </div>
  );
}
```

## 주의

- 버튼 색은 `--surface-base` 배경에 `--border-gray-subtle` 테두리와 `--text-gray-bold` 글자입니다. 초록색이 아닙니다.
- 버튼 너비는 글자에 맞춰집니다. `style` prop은 받지 않습니다.
