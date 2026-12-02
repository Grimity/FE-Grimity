번호로 이동하는 페이지네이션입니다. 목록 아래에서 페이지를 넘길 때 씁니다. 화면 위쪽 바가 아닙니다.

## 언제 쓰나요

- 게시글 목록이나 검색 결과처럼 페이지로 나뉜 목록 아래에 씁니다.
- 위쪽 상단 바는 `Gnb`를 쓰세요.
- 슬라이드의 `1 / 10` 같은 위치 표시는 `Counter`를 쓰세요.

## 변형

- `currentPage`: 현재 페이지입니다. 1부터 시작합니다.
- `totalPages`: 전체 페이지 수입니다.
- `onPageChange`: 번호나 이전, 다음을 누르면 새 페이지 번호와 함께 불립니다. 현재 페이지는 호출하는 쪽에서 상태로 갖습니다.
- `maxVisiblePages`: 한 번에 보여줄 번호 수입니다. 기본은 10입니다.
- `prevIcon`, `nextIcon`: 이전과 다음 화살표를 다른 노드로 바꿉니다.

## 예시

```jsx
const { Navigation } = window.GrimityDS;

function BoardPagination() {
  const [page, setPage] = React.useState(3);
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)", display: "flex", justifyContent: "center" }}>
      <Navigation currentPage={page} totalPages={8} onPageChange={setPage} />
    </div>
  );
}
```

## 주의

- 번호는 `maxVisiblePages`개씩 묶어서 나옵니다. 기본값에서 12쪽이면 11부터 20까지 나오고, 마지막 묶음은 `totalPages`에서 끝납니다.
- 현재 페이지 번호에는 `aria-current="page"`가 붙습니다.
- 첫 페이지에서는 이전, 마지막 페이지에서는 다음 화살표가 비활성화됩니다.
