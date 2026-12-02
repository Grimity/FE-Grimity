체크 표시 하나만 있는 선택 아이콘입니다. 목록에서 선택된 줄을 나타낼 때 씁니다.

## 언제 쓰나요

- 정렬 기준이나 옵션 목록처럼 줄 하나가 선택됐다는 표시에 씁니다.
- 네모 체크박스 모양이 필요한 동의, 여러 항목 선택은 `CheckBox`를 쓰세요.
- 켜고 끄는 설정은 `Toggle`, 여러 개 중 하나 고르기는 `RadioButton`을 쓰세요.

## 변형

- `checked`: 선택 여부입니다. 선택되면 `--icon-primary-normal` 초록색이 되고, 아니면 옅은 회색입니다. 기본은 선택 안 됨입니다.
- `disabled`: 흐려지고 누를 수 없습니다.
- `onClick`: 상태를 직접 바꿔 주는 제어형입니다. `checked`를 상태로 관리하세요.
- 버튼의 다른 HTML 속성(`aria-label`, `id`, `style` 등)도 그대로 전달됩니다.

## 예시

```jsx
const { CheckMark } = window.GrimityDS;

function SortOptions() {
  const options = ["최신순", "인기순", "댓글순"];
  const [selected, setSelected] = React.useState("최신순");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-8)", width: 200 }}>
      {options.map((option) => (
        <div
          key={option}
          style={{ display: "flex", alignItems: "center", justifyContent: "space-between", color: "var(--text-gray-bold)" }}
        >
          <span>{option}</span>
          <CheckMark checked={selected === option} onClick={() => setSelected(option)} aria-label={option} />
        </div>
      ))}
    </div>
  );
}
```

## 주의

- 아이콘 크기는 24px로 고정입니다. `size` prop은 없습니다.
- 선택 안 됨 상태에서도 옅은 체크가 보입니다. 선택된 줄에만 보이게 하려면 직접 숨기세요.
