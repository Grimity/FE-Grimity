고른 값을 보여 주는 드롭다운 버튼입니다. 정렬 기준이나 검색 범위를 고를 때 씁니다.

## 언제 쓰나요

- 정렬, 검색 대상처럼 옵션 몇 개 중 하나를 고를 때 씁니다.
- 버튼에는 지금 고른 옵션의 `label`이 보입니다. `value`가 `options`에 없으면 라벨이 비어 보이니 항상 옵션 중 하나를 넘기세요.
- 값은 직접 관리해야 합니다. `value`와 `onChange`를 짝으로 넘기세요.

## 변형

- `options`: 필수입니다. `{ label, value }` 배열입니다.
- `value`, `onChange(value)`: 필수입니다.
- `variant`: `"outline"`(기본, 테두리가 있는 버튼), `"text"`(글자만 있는 버튼)
- `displayMode`: `"menu"`(기본)는 버튼 아래에 메뉴가 열립니다. `"bottomSheet"`는 아래에서 시트가 올라옵니다.
- `bottomSheetTitle`: `"bottomSheet"`일 때 시트의 제목입니다.
- `align`: 메뉴가 열리는 쪽입니다. `"right"`(기본), `"left"`. `"menu"`일 때만 의미가 있습니다.
- `renderDropdown(close)`: `"menu"`일 때 기본 옵션 메뉴 대신 직접 만든 내용을 넣습니다. 안에서 `close()`로 닫습니다.
- `disabled`: 누를 수 없습니다.

## 예시

```jsx
const { Filter } = window.GrimityDS;

function SortFilter() {
  const [sort, setSort] = React.useState("latest");
  const options = [
    { label: "최신순", value: "latest" },
    { label: "오래된순", value: "oldest" },
    { label: "좋아요순", value: "popular" },
  ];
  return <Filter variant="text" options={options} value={sort} onChange={setSort} />;
}
```

```jsx
const { Filter } = window.GrimityDS;

function SearchScope() {
  const [scope, setScope] = React.useState("title");
  const options = [
    { label: "제목", value: "title" },
    { label: "작성자", value: "author" },
    { label: "내용", value: "content" },
  ];
  return (
    <Filter
      variant="outline"
      displayMode="bottomSheet"
      bottomSheetTitle="검색 범위"
      options={options}
      value={scope}
      onChange={setScope}
    />
  );
}
```

## 주의

- `"bottomSheet"`에서는 옵션을 고르면 시트가 자동으로 닫힙니다.
