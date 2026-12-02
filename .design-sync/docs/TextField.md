한 줄짜리 텍스트 입력창입니다. 닉네임, 제목, 검색어, 링크처럼 짧은 글을 받을 때 씁니다.

## 언제 쓰나요

- 한 줄 입력에 씁니다. 여러 줄 글은 `TextArea`를 쓰세요.
- 라벨과 안내 문구, 글자 수가 함께 필요하면 `Input`으로 감싸세요. `TextField`만 쓰면 라벨과 안내 문구가 없습니다.
- `@` 멘션을 받는 댓글 입력은 `MentionTextField`를 쓰세요.

## 변형

- `variant`: `"default"`, `"count"`, `"search"`, `"title"`
  - `"count"`: 오른쪽에 `현재/최대` 글자 수를 보여 줍니다. `maxCount`가 있을 때만 나오고, 입력도 그 길이로 막힙니다.
  - `"search"`: 왼쪽에 돋보기 아이콘이 붙고, 값이 있으면 오른쪽에 지우기 버튼이 나옵니다. 지우면 `onClear`가 불립니다.
  - `"title"`: 글쓰기 화면의 큰 제목 입력창입니다. `maxCount`가 있으면 글자 수도 보여 줍니다. 이 변형은 `size`가 높이를 바꾸지 않고 글자 크기만 바꿉니다.
- `size`: `"md"`(기본), `"sm"`
- `status`: `"default"`(기본), `"error"`, `"success"`, `"disabled"`. `"disabled"`는 `disabled` 속성과 같습니다.
- `prefix`: 입력값 앞에 고정으로 붙는 내용입니다. 문자열이면 글자 스타일이 적용됩니다.
- `placeholder`, `value`, `defaultValue`, `onChange`, `name` 같은 `<input>` 속성을 그대로 받습니다. `type`은 받지 않습니다.

## 예시

```jsx
const { TextField } = window.GrimityDS;

function SearchBar() {
  const [keyword, setKeyword] = React.useState("");
  return (
    <div style={{ maxWidth: 480 }}>
      <TextField
        variant="search"
        placeholder="그림, 작가, 글을 검색해보세요."
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
        onClear={() => setKeyword("")}
      />
    </div>
  );
}
```

```jsx
const { TextField } = window.GrimityDS;

function ProfileUrlField() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)", maxWidth: 480 }}>
      <TextField variant="title" maxCount={32} placeholder="제목을 입력해주세요" />
      <TextField variant="count" maxCount={20} prefix="www.grimity.com/" />
    </div>
  );
}
```

## 주의

- 오류 문구는 `TextField`에 없습니다. `status="error"`는 테두리와 배경 색만 바꿉니다. 문구가 필요하면 `Input`의 `helperMessage`를 쓰세요.
- 폭을 정하려면 감싸는 요소에 `maxWidth`를 주세요.
