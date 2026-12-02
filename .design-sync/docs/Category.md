알약 모양의 필터 탭 항목입니다. 앨범처럼 이름과 개수가 붙은 분류를 고를 때 씁니다.

## 언제 쓰나요

- 프로필의 앨범 목록처럼 가로로 늘어놓고 하나를 고르는 분류에 씁니다.
- 선택된 항목은 브랜드 초록 배경에 흰 글자로 채워집니다. 화면에서 눈에 띄는 필터가 필요할 때 알맞습니다.
- 밑줄로 구분하는 페이지 탭은 `Tab`, 회색 트랙 안의 분할 탭은 `CommissionTab`을 쓰세요.
- 항목 하나만 그리는 컴포넌트입니다. 여러 개를 가로로 나열하고 선택된 인덱스는 직접 관리하세요.

## 변형

- `size`: `"lg"`(높이 40px, 기본), `"md"`(작은 알약, 모바일용)
- `active`: 선택 상태입니다. 기본은 `false`입니다.
- `title`: 항목 이름입니다.
- `showNumber`, `number`: 이름 옆에 개수를 보여 줍니다. `showNumber`의 기본은 `true`라서 `number`가 없으면 빈 칸이 생깁니다. 개수가 없는 항목에는 `showNumber={false}`를 넘기세요.
- `iconOnly`: 글자 없이 아이콘만 있는 정사각형 항목이 됩니다. 이때는 `aria-label`을 꼭 넘기세요.
- `onClick`: 항목을 눌렀을 때 호출됩니다.

## 예시

```jsx
const { Category } = window.GrimityDS;

function AlbumFilter() {
  const [active, setActive] = React.useState(0);
  const albums = [
    { name: "전체", count: null },
    { name: "일러스트", count: 52 },
    { name: "낙서", count: 12 },
  ];

  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)", flexWrap: "wrap" }}>
      {albums.map((album, index) => (
        <Category
          key={album.name}
          size="lg"
          active={active === index}
          title={album.name}
          showNumber={album.count !== null}
          number={album.count}
          onClick={() => setActive(index)}
        />
      ))}
    </div>
  );
}
```

```jsx
const { Category, Icon } = window.GrimityDS;

function AddAlbum() {
  return <Category size="md" iconOnly={<Icon name="plus" size={16} />} aria-label="앨범 추가" />;
}
```

## 주의

- 항목 사이 간격은 컴포넌트가 주지 않습니다. 감싸는 요소에 `display: flex`와 `gap`을 주세요.
- 이 컴포넌트는 `role="tab"`이 아니라 `aria-pressed` 버튼입니다.
