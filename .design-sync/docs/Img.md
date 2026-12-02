업로드한 이미지를 미리 보여 주는 카드입니다. 대표 이미지 지정 버튼과 삭제 버튼이 달려 있습니다.

## 언제 쓰나요

- 그림 올리기 화면에서 이미지 목록을 보여 주고 대표 이미지를 고르게 할 때 씁니다.
- 이미지를 올리는 칸은 `ImgUpload`를 쓰세요. 둘을 같은 `size`로 나란히 두면 크기가 맞습니다.
- 피드 목록용 카드는 `Album`을 쓰세요.

## 변형

- `size`: `"md"`(너비 160px, 기본), `"lg"`(너비 200px). 이미지는 정사각형입니다.
- `title`: 이미지 아래에 보이는 파일 이름입니다. 필수입니다.
- `isRepresentative`: 왼쪽 위 `대표` 배지의 선택 상태입니다. 넘기면 부모가 관리하고, 넘기지 않으면 카드가 스스로 토글합니다.
- `onRepresentativeClick`: `대표` 배지를 눌렀을 때 호출됩니다.
- `onDeleteClick`: 넘겼을 때만 오른쪽 위에 삭제 버튼이 나옵니다.
- `objectFit`: `"cover"`(기본) 또는 `"contain"`. 이미지 전체가 보여야 하면 `"contain"`을 쓰세요.
- `imageUrl`을 생략하면 기본 썸네일이 나옵니다.
- `unoptimized`: 로컬 미리보기 URL을 그대로 그릴 때 쓰는 prop입니다. 디자인 목업에서는 필요 없습니다.

## 예시

```jsx
const { Img } = window.GrimityDS;

function UploadedImages() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-12)" }}>
      <Img
        imageUrl="https://picsum.photos/id/1011/400/400"
        title="sketch-01.png"
        isRepresentative
        onRepresentativeClick={() => {}}
        onDeleteClick={() => {}}
      />
      <Img
        imageUrl="https://picsum.photos/id/1025/400/400"
        title="sketch-02.png"
        objectFit="contain"
        onDeleteClick={() => {}}
      />
    </div>
  );
}
```

## 주의

- `대표` 배지는 항상 보입니다. 숨기는 prop은 없습니다.
