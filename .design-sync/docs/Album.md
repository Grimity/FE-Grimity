그림 한 점을 보여 주는 정사각형 카드입니다. 썸네일, 제목, 작성자, 좋아요 수와 조회 수가 한 묶음입니다.

## 언제 쓰나요

- 피드 목록, 인기 그림, 랭킹처럼 그림을 격자나 목록으로 보여 줄 때 씁니다.
- 여러 장 중에서 고르는 화면이면 `variant="check"`를 쓰세요.
- 썸네일만 필요하고 글자가 없는 선택 카드는 `AlbumCard`를 쓰세요.
- 너비는 부모를 따르는 정사각형입니다. 부모에 너비를 정해 주세요.

## 변형

- `variant`: `"mainTitle"`(기본), `"check"`, `"rank"`
- `"mainTitle"`: 이미지 오른쪽 아래에 하트 버튼이 생깁니다. `onLikeClick`을 넘겼을 때만 누를 수 있습니다.
- `"rank"`: 하트는 같고, `rank`(1부터 4)에 맞는 순위 아이콘이 왼쪽 위에 붙습니다.
- `"check"`: 오른쪽 위에 체크 상자가 생기고, 선택하면 초록 테두리가 붙습니다. 하트는 나오지 않습니다.
- `checked`, `isLiked`: 넘기면 부모가 상태를 가집니다. 넘기지 않으면 카드가 스스로 토글합니다.
- `imageUrl`을 생략하면 기본 썸네일이 나옵니다.
- `feedHref`: 이미지와 제목이 링크가 됩니다. `linkHref`도 같은 위치를 링크로 만들지만 함께 쓰지 마세요.
- `onClick`: 카드 전체를 누를 수 있게 합니다. `feedHref`나 `linkHref`가 있으면 무시됩니다.
- `title`, `nickname`은 요소도 받습니다. 제목은 한 줄까지만 보입니다.

## 예시

```jsx
const { Album } = window.GrimityDS;

function PopularFeeds() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-16)", width: 560 }}>
      <Album
        variant="rank"
        rank={1}
        imageUrl="https://picsum.photos/id/1011/400/400"
        title="노을 지는 바다"
        nickname="모모"
        likeCount={128}
        viewCount={2310}
        onLikeClick={() => {}}
      />
      <Album variant="rank" rank={2} imageUrl="https://picsum.photos/id/1025/400/400" title="낮잠 자는 강아지" nickname="하루" likeCount={96} viewCount={1804} isLiked onLikeClick={() => {}} />
    </div>
  );
}
```

```jsx
const { Album } = window.GrimityDS;

function PickCover() {
  return (
    <div style={{ width: 180 }}>
      <Album variant="check" imageUrl="https://picsum.photos/id/1035/400/400" title="산책길 스케치" nickname="나무" likeCount={12} viewCount={340} onCheckClick={() => {}} />
    </div>
  );
}
```

## 주의

- `check` 변형에서 체크 상자 버튼은 `onCheckClick` 없이도 보이고 눌립니다. `onCheckClick`을 넘기면 이미지 영역을 눌러서도 선택됩니다.
- 좋아요 수와 조회 수는 항상 보입니다.
