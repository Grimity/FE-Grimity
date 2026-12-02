화면 가운데에 띄우는 로딩 카드입니다. 스피너와 안내 문구를 한 번에 보여 줍니다.

## 언제 쓰나요

- 이미지 업로드처럼 시간이 걸리는 작업 중에 사용자를 기다리게 할 때 씁니다.
- 흰 카드 안에 큰 스피너, 제목, 설명이 세로로 쌓입니다.
- 앱에서는 모달이나 백드롭 위에 띄워 씁니다. 카드 자체에는 배경 어둡게 처리나 위치 고정이 없습니다.
- 카드 없이 스피너만 필요하면 `RefreshLoading`을 쓰세요.

## 변형

- `title`: 카드 제목입니다. 기본은 `"로딩 중이에요"`입니다.
- `description`: 제목 아래 설명입니다. 넘기지 않으면 그리지 않습니다. 줄바꿈 문자는 그대로 줄이 바뀝니다.

## 예시

```jsx
const { PageLoading } = window.GrimityDS;

function UploadingScreen() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        minHeight: 360,
        background: "var(--bg-overlay-black)",
        fontFamily: "var(--font-family-primary)",
      }}
    >
      <PageLoading
        title="이미지를 업로드 중이에요"
        description="이미지 업로드 도중 화면을 닫거나 뒤로가면 업로드가 중단될 수 있어요"
      />
    </div>
  );
}
```

## 주의

- 카드는 `--surface-base` 배경이라서 어두운 바탕 위에서도 밝게 보입니다. `dark` 타입은 없습니다.
- 스피너 크기는 40px로 고정입니다.
