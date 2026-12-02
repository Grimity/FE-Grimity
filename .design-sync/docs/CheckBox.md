네모 체크박스입니다. 약관 동의나 목록 항목 선택에 씁니다.

## 언제 쓰나요

- 약관 동의, 전체 선택, 목록에서 여러 개 고르기처럼 독립적으로 선택하는 항목에 씁니다.
- 누르면 즉시 적용되는 설정은 `Toggle`을 쓰세요.
- 여러 개 중 하나만 고르는 선택은 `RadioButton`을 쓰세요.
- 옵션 목록 안에서 선택된 줄 끝에 붙는 체크 표시는 `CheckMark`를 쓰세요.
- 옆 라벨은 컴포넌트에 없습니다. 글자는 직접 옆에 배치하세요.

## 변형

- `active`: 선택 여부입니다. 선택되면 초록색 채워진 체크 아이콘이 됩니다. 기본은 선택 안 됨입니다.
- `size`: `"medium"`(아이콘 24px, 기본), `"small"`(16px)
- `disabled`: 흐려지고 누를 수 없습니다.
- `onClick`: 상태를 직접 바꿔 주는 제어형입니다. `active`를 상태로 관리하세요.
- 버튼의 다른 HTML 속성(`aria-label`, `id`, `style` 등)도 그대로 전달됩니다.

## 예시

```jsx
const { CheckBox } = window.GrimityDS;

function AgreeRow() {
  const [agree, setAgree] = React.useState(false);
  return (
    <div style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)" }}>
      <CheckBox active={agree} onClick={() => setAgree(!agree)} aria-label="약관 동의" />
      <span style={{ color: "var(--text-gray-normal)" }}>서비스 이용약관에 동의합니다.</span>
    </div>
  );
}
```

```jsx
const { CheckBox } = window.GrimityDS;

function SmallStates() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-12)" }}>
      <CheckBox size="small" aria-label="선택 안 됨" />
      <CheckBox size="small" active aria-label="선택됨" />
      <CheckBox size="small" active disabled aria-label="선택됨, 비활성" />
    </div>
  );
}
```

## 주의

- 글자를 눌러도 선택되게 하려면 글자 쪽에도 같은 `onClick`을 직접 달아야 합니다.
- `children`은 넘기지 마세요. 아이콘이 고정으로 그려집니다.
