알약 모양의 작은 라벨입니다. 작품에 붙은 태그 이름을 보여 줄 때 씁니다.

## 언제 쓰나요

- 작품이나 글에 붙은 태그를 읽기용으로 보여 줄 때 씁니다. 글자는 `children`으로 넘깁니다.
- 태그를 직접 입력하고 지우는 입력칸은 `TagSelect`를 쓰세요.

## 변형

- `size`: `"md"`(기본), `"xs"`
- `active`: 기본은 켜짐이라 글자가 진한 색입니다. `false`로 하면 글자가 연한 색이 됩니다.
- `onRemove`: 넘기면 오른쪽에 `x` 버튼이 붙고 누르면 이 함수가 불립니다. 버튼의 `aria-label`은 "태그 삭제"입니다.
- `icon`: 오른쪽에 아이콘을 붙입니다. `onRemove`가 있으면 `onRemove` 버튼이 대신 나옵니다. 아이콘은 `<Icon size={16} />`을 넘기세요.
- `<span>`의 표준 속성(`onClick`, `id`, `style` 등)을 받습니다.

## 예시

```jsx
const { Tag } = window.GrimityDS;

function TagList() {
  const tags = ["풍경", "수채화", "일러스트"];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--spacing-8)" }}>
      {tags.map((tag) => (
        <Tag key={tag} size="md">
          {tag}
        </Tag>
      ))}
    </div>
  );
}
```

```jsx
const { Tag, Icon } = window.GrimityDS;

function TagVariants() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)", alignItems: "center" }}>
      <Tag size="xs" active={false}>비활성</Tag>
      <Tag size="md" icon={<Icon name="plus" size={16} />}>추가</Tag>
      <Tag size="md" onRemove={() => {}}>삭제 가능</Tag>
    </div>
  );
}
```

## 주의

- 태그 이름 앞에 `#`을 자동으로 붙이지 않습니다. 필요하면 글자에 직접 넣으세요.
