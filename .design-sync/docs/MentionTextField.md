`@`를 입력하면 사용자 목록이 열리는 한 줄 입력창입니다. 댓글에서 다른 사용자를 언급할 때 씁니다.

## 언제 쓰나요

- 댓글이나 답글에서 사용자를 `@닉네임`으로 언급해야 할 때 씁니다.
- 멘션이 필요 없는 일반 입력은 `TextField`를 쓰세요.
- 라벨과 안내 문구가 필요하면 `Input`에서 `inputType="mention"`으로 감싸세요.

## 변형

- `mentionItems`: 필수입니다. `{ id, name }` 배열이며, `@` 뒤에 입력한 글자가 `name`에 포함된 항목만 목록에 나옵니다.
- `size`: `"md"`(기본), `"sm"`
- `status`: `"default"`(기본), `"error"`, `"success"`, `"disabled"`
- `maxCount`: 넘기면 오른쪽에 `현재/최대` 글자 수가 보이고, 그 길이를 넘는 입력은 막힙니다.
- `onChange(value, mentionIds)`: 글자와 언급된 사용자의 `id` 배열을 함께 돌려줍니다.
- `onMentionSelect(item)`: 목록에서 사용자를 골랐을 때 불립니다.
- `onKeyDown`: Enter 키는 줄바꿈이 되지 않고 이 함수로만 전달됩니다. 전송 동작을 여기서 처리하세요.
- `placeholder`, `defaultValue`, `disabled`, `onFocus`, `onBlur`를 받습니다.

## 예시

```jsx
const { MentionTextField } = window.GrimityDS;

function CommentBox() {
  const [ids, setIds] = React.useState([]);
  const users = [
    { id: "u1", name: "그리미" },
    { id: "u2", name: "연필" },
    { id: "u3", name: "수채화" },
  ];
  return (
    <div style={{ maxWidth: 480, display: "flex", flexDirection: "column", gap: "var(--spacing-8)" }}>
      <MentionTextField
        placeholder="댓글을 남겨보세요. @로 언급할 수 있어요."
        maxCount={200}
        mentionItems={users}
        onChange={(value, mentionIds) => setIds(mentionIds)}
        onKeyDown={(e) => {
          if (e.key === "Enter") setIds([]);
        }}
      />
      <span style={{ fontFamily: "var(--font-family-primary)", fontSize: "var(--font-size-sm)", color: "var(--text-gray-normal)" }}>
        언급한 사용자 {ids.length}명
      </span>
    </div>
  );
}
```

## 주의

- 값을 `value`로 제어하지 않습니다. 초기 글만 `defaultValue`로 넘기고 이후 값은 `onChange`로 받으세요.
- 목록은 `@`를 입력한 뒤 일치하는 항목이 있을 때만 열립니다. 일치하는 항목이 없으면 아무것도 나오지 않습니다.
