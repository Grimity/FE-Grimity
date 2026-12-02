글자 없이 썸네일만 보여 주는 정사각형 선택 카드입니다. 선택하면 순번 배지가 붙습니다.

## 언제 쓰나요

- 그림을 여러 장 골라 순서를 정하는 화면에서 씁니다. 예를 들어 앨범에 담을 그림을 고를 때입니다.
- 제목, 작성자, 좋아요 수까지 보여야 하면 `Album`을 쓰세요.
- 카드 너비는 부모를 따르고 최소 160px입니다. 부모에 너비를 정해 주세요.

## 변형

- `checked`: `true`면 초록 테두리가 생기고 오른쪽 위에 `count` 숫자 배지가 붙습니다. 기본은 `false`입니다.
- `count`: 배지에 표시할 순번입니다. 기본은 `0`입니다. `checked`가 아니면 보이지 않습니다.
- `imageUrl`: 생략하면 기본 썸네일이 나옵니다.
- `onClick`: 넘기면 카드를 누를 수 있고 키보드로도 활성화됩니다. 선택 상태는 직접 관리하세요. 카드가 스스로 토글하지 않습니다.

## 예시

```jsx
const { AlbumCard } = window.GrimityDS;

function CoverPicker() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "var(--spacing-8)", width: 540 }}>
      <AlbumCard imageUrl="https://picsum.photos/id/1011/400/400" checked count={1} onClick={() => {}} />
      <AlbumCard imageUrl="https://picsum.photos/id/1025/400/400" checked count={2} onClick={() => {}} />
      <AlbumCard imageUrl="https://picsum.photos/id/1035/400/400" onClick={() => {}} />
    </div>
  );
}
```

## 주의

- `checked`와 `count`를 직접 맞춰 주세요. `checked`만 켜고 `count`를 빼면 배지에 0이 보입니다.
