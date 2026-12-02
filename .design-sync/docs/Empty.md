목록이 비었거나 결과가 없을 때 보여 주는 안내 화면입니다. 일러스트, 제목, 설명, 버튼으로 이루어집니다.

## 언제 쓰나요

- 검색 결과가 없거나 피드, 알림, 채팅 목록이 비었을 때 씁니다.
- 한 줄짜리 오류 알림은 `Toast`나 `Alert`를 쓰세요.
- 너비는 부모를 따르고 최대 375px입니다. 가운데에 두려면 부모에서 정렬하세요.

## 변형

- `title`: 필수입니다. 제목 한 줄입니다.
- `content`: 제목 아래 설명입니다. 두 줄까지 보이고 줄 바꿈 문자는 그대로 줄이 바뀝니다.
- `size`: `"md"`(기본), `"xl"`. `"xl"`은 제목과 설명이 크고 버튼도 한 단계 큽니다.
- `mobileSize`: 모바일 화면에서만 쓸 `size`입니다.
- `iconName`: 일러스트 이름입니다. 기본은 `"illust-upload-success"`입니다. `"illust-result-null"`, `"illust-user"`, `"illust-alarm"`, `"illust-replay"`, `"illust"`, `"illust-success"`, `"illust-warning"`이 있습니다.
- `icon`: 요소를 직접 넘기면 `iconName` 대신 그것이 나옵니다.
- `buttonLabel`, `onButtonClick`: 둘 다 있을 때만 버튼이 나옵니다.
- `buttonVariant`: `"solid"`(기본), `"outline"`

## 예시

```jsx
const { Empty } = window.GrimityDS;

function NoSearchResult() {
  return (
    <div style={{ display: "flex", justifyContent: "center", background: "var(--surface-base)" }}>
      <Empty
        size="xl"
        iconName="illust-result-null"
        title="검색 결과가 없어요"
        content={"다른 검색어로 다시 찾아보세요.\n철자를 확인해 보세요."}
      />
    </div>
  );
}
```

```jsx
const { Empty } = window.GrimityDS;

function NoFeeds() {
  return (
    <div style={{ display: "flex", justifyContent: "center" }}>
      <Empty
        title="아직 올린 그림이 없어요"
        content="첫 그림을 올려 보세요."
        buttonLabel="그림 올리기"
        buttonVariant="outline"
        onButtonClick={() => {}}
      />
    </div>
  );
}
```

## 주의

- 일러스트 크기는 60px로 고정입니다.
- `buttonLabel`만 넘기고 `onButtonClick`을 빼면 버튼이 나오지 않습니다.
