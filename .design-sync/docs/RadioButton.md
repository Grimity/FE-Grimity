여러 개 중 하나만 고르는 원형 라디오 버튼입니다.

## 언제 쓰나요

- 같은 묶음에서 하나만 고를 수 있는 선택에 씁니다. 예를 들어 신고 사유, 공개 범위입니다.
- 여러 개를 동시에 고를 수 있으면 `CheckBox`를 쓰세요.
- 누르면 즉시 적용되는 켜짐과 꺼짐은 `Toggle`을 쓰세요.
- 한 묶음을 이루는 그룹 컴포넌트는 없습니다. 선택된 값은 직접 상태로 관리하고 각 항목에 `selected`를 계산해 넘기세요.
- 옆 라벨은 컴포넌트에 없습니다. 글자는 직접 옆에 배치하세요.

## 변형

- `selected`: 선택 여부입니다. 선택되면 테두리가 초록색이 되고 안쪽에 점이 생깁니다. 기본은 선택 안 됨입니다.
- `disabled`: 흐려지고 누를 수 없습니다.
- `onClick`: 상태를 직접 바꿔 주는 제어형입니다.
- 버튼의 다른 HTML 속성(`aria-label`, `id`, `style` 등)도 그대로 전달됩니다.

## 예시

```jsx
const { RadioButton } = window.GrimityDS;

function VisibilityOptions() {
  const options = ["전체 공개", "팔로워 공개", "비공개"];
  const [value, setValue] = React.useState("전체 공개");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)" }}>
      {options.map((option) => (
        <div key={option} style={{ display: "flex", alignItems: "center", gap: "var(--spacing-8)" }}>
          <RadioButton selected={value === option} onClick={() => setValue(option)} aria-label={option} />
          <span style={{ color: "var(--text-gray-bold)" }}>{option}</span>
        </div>
      ))}
    </div>
  );
}
```

## 주의

- 크기는 24px로 고정입니다. `size` prop은 없습니다.
- 선택된 항목을 다시 눌러도 스스로 해제되지 않습니다. 상태는 직접 정하세요.
