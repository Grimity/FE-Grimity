이미지를 추가하는 정사각형 버튼입니다. 갤러리 아이콘과 안내 문구가 가운데에 놓입니다.

## 언제 쓰나요

- 그림 올리기 화면에서 이미지를 새로 추가하는 칸으로 씁니다.
- 올라간 이미지를 보여 주는 카드는 `Img`를 쓰세요. 같은 `size`를 쓰면 한 줄에 나란히 놓았을 때 크기가 맞습니다.
- 일반 버튼은 `SolidButton`이나 `OutlinedButton`을 쓰세요.

## 변형

- `size`: `"md"`(너비 160px, 기본), `"lg"`(너비 200px). 높이는 너비와 같습니다.
- `description`: 문자열 배열입니다. 항목마다 한 줄로 아이콘 아래에 나옵니다. 비워 두면 아이콘만 보입니다.
- `onClick`: 칸을 눌렀을 때 호출됩니다. 파일 선택창은 직접 열어야 합니다.

## 예시

```jsx
const { Img, ImgUpload } = window.GrimityDS;

function ImageRow() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-12)" }}>
      <Img imageUrl="https://picsum.photos/id/1011/400/400" title="sketch-01.png" isRepresentative onDeleteClick={() => {}} />
      <ImgUpload description={["이미지 추가", "최대 10장"]} onClick={() => {}} />
    </div>
  );
}
```

```jsx
const { ImgUpload } = window.GrimityDS;

function LargeUpload() {
  return <ImgUpload size="lg" description={["그림을 올려 주세요"]} onClick={() => {}} />;
}
```

## 주의

- 요소는 `button`입니다. 안에 다른 버튼을 넣지 마세요.
- 안내 문구는 항목마다 한 줄이 됩니다. 줄을 나누려면 배열 항목을 나누세요.
