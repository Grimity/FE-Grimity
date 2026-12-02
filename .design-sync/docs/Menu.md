항목 목록을 드롭다운으로 보여주는 메뉴입니다. 트리거를 감싸면 열고 닫는 일까지 맡습니다.

## 언제 쓰나요

- 정렬 기준 고르기, 프로필 메뉴처럼 짧은 선택지를 띄울 때 씁니다.
- 트리거를 `trigger`로 넘기면 클릭으로 열리고, 항목을 고르거나 바깥을 누르거나 Esc를 누르면 닫힙니다.
- 더보기 버튼처럼 모바일에서 하단 시트로 바꿔야 하면 `ActionMenu`를 쓰세요.
- `trigger`를 생략하면 드롭다운 없이 목록만 제자리에 그려집니다. 위치는 부모가 정합니다.

## 변형

- `items`: `{ label, onClick, selected, danger, borderBottom }` 배열입니다.
- `selected`: 오른쪽에 초록 체크가 붙습니다. 정렬처럼 현재 값을 보여줄 때 씁니다.
- `danger`: 삭제나 신고처럼 위험한 동작의 글자 색이 바뀝니다.
- `borderBottom`: 해당 항목 아래에 구분선을 넣습니다.
- `trigger`: 메뉴를 여는 노드입니다.
- `align`: `"right"`(기본)와 `"left"`입니다. 트리거 기준 드롭다운 정렬입니다.
- `open`, `onOpenChange`: 넘기면 열림 상태를 직접 제어합니다. 생략하면 스스로 관리합니다.
- `disabled`: 트리거를 눌러도 열리지 않습니다.
- `content`: 넘기면 `items` 목록 대신 이 노드가 드롭다운 본문이 됩니다.

## 예시

```jsx
const { Menu, OutlinedButton, Icon } = window.GrimityDS;

function SortMenu() {
  const [sort, setSort] = React.useState("latest");
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)", height: 220 }}>
      <Menu
        align="left"
        trigger={
          <OutlinedButton size="small" iconRight={<Icon name="chevron-down" size={16} />}>
            {sort === "latest" ? "최신순" : "인기순"}
          </OutlinedButton>
        }
        items={[
          { label: "최신순", selected: sort === "latest", onClick: () => setSort("latest") },
          { label: "인기순", selected: sort === "popular", onClick: () => setSort("popular") },
        ]}
      />
    </div>
  );
}
```

## 주의

- 드롭다운은 `position: absolute`로 트리거 아래에 뜹니다. 잘리지 않게 부모에 `overflow: hidden`을 피하고 아래 공간을 두세요.
- 목록의 최소 너비는 150px입니다.
