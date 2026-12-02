태그를 입력해서 추가하고 지우는 입력칸입니다. 작품이나 글을 올릴 때 태그를 받는 데 씁니다.

## 언제 쓰나요

- 업로드나 글쓰기 폼에서 태그 여러 개를 받을 때 씁니다.
- 입력한 태그는 `Tag` 알약으로 쌓입니다. 태그를 읽기만 하는 화면은 `Tag`를 쓰세요.
- 일반 한 줄 글은 `TextField`를 쓰세요.

## 동작

- 글자를 쓰고 Enter나 스페이스를 누르면 `onAddTag(태그)`가 불립니다. 앞뒤 공백은 지워서 넘깁니다.
- 입력칸이 비어 있을 때 Backspace를 누르면 마지막 태그의 번호로 `onRemoveTag(index)`가 불립니다.
- 각 태그의 `x` 버튼을 눌러도 `onRemoveTag(index)`가 불립니다.
- 태그가 `maxTags`개가 되면 입력칸이 사라지고 더 추가할 수 없습니다.

## 변형

- `tags`: 필수입니다. 현재 태그 문자열 배열입니다.
- `onAddTag`, `onRemoveTag`: 필수입니다. 이 컴포넌트는 목록을 스스로 갖지 않으니 상태를 직접 관리하세요.
- `placeholder`: 기본은 `"태그 추가"`입니다.
- `maxTags`: 태그 최대 개수입니다.
- `size`: `"md"`(기본), `"xs"`

## 예시

```jsx
const { TagSelect } = window.GrimityDS;

function TagField() {
  const [tags, setTags] = React.useState(["풍경", "수채화"]);
  return (
    <div style={{ maxWidth: 480 }}>
      <TagSelect
        tags={tags}
        maxTags={5}
        placeholder="태그 추가"
        onAddTag={(tag) => setTags((prev) => (prev.includes(tag) ? prev : [...prev, tag]))}
        onRemoveTag={(index) => setTags((prev) => prev.filter((_, i) => i !== index))}
      />
    </div>
  );
}
```

## 주의

- 같은 태그를 막지 않습니다. 중복 처리는 `onAddTag`에서 하세요.
- 입력칸 앞에 `#`이 보입니다. 넘기는 태그 글자에는 `#`을 넣지 마세요.
