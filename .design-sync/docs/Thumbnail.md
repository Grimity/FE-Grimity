정해진 가로세로 비율로 이미지를 채워 보여 주는 박스입니다. 이미지가 없으면 로고가 든 회색 자리 표시가 나옵니다.

## 언제 쓰나요

- 커버 이미지, 배너, 카드 위쪽 이미지처럼 비율을 고정해야 하는 이미지에 씁니다.
- 동그란 프로필 사진은 `Avatar`를 쓰세요.
- 너비는 부모의 100%이고 높이는 `ratio`로 정해집니다. 부모에 너비를 주세요.

## 변형

- `ratio`: `"1/1"`(기본), `"5/4"`, `"4/3"`, `"3/2"`, `"16/10"`, `"16/9"`, `"2/1"`, `"21/9"`, `"4/1"`, `"3/4"`
- `src`: 이미지 주소입니다. 이미지는 박스를 가득 채우도록 잘려서 들어갑니다.
- `src`를 생략하면 중앙에 회색 로고가 있는 배경이 나옵니다.
- `alt`: 필수입니다. 장식용이면 빈 문자열을 넘기세요.

## 예시

```jsx
const { Thumbnail } = window.GrimityDS;

function CoverImages() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-12)", width: 360 }}>
      <Thumbnail src="https://picsum.photos/id/1018/800/200" alt="프로필 커버" ratio="4/1" />
      <Thumbnail src="https://picsum.photos/id/1015/800/450" alt="전시 포스터" ratio="16/9" />
      <Thumbnail alt="" ratio="2/1" />
    </div>
  );
}
```

## 주의

- 모서리는 둥글지 않습니다. 둥글게 하려면 부모에 `border-radius: var(--radius-md)`와 `overflow: hidden`을 주세요.
