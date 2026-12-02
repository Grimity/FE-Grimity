입력창 위에 붙는 라벨입니다. 필수 항목 표시(`*`)를 함께 보여 줄 수 있습니다.

## 언제 쓰나요

- 입력창 위의 라벨 글자가 필요할 때 씁니다.
- `Input`을 쓰면 `label`과 `showEssential`로 이미 들어 있습니다. `TextField` 등을 직접 배치할 때만 따로 쓰세요.
- `htmlFor`에 입력창의 `id`를 넘기면 `<label>`로 그려져 라벨을 눌렀을 때 입력창에 포커스가 갑니다. 넘기지 않으면 `<span>`입니다.

## 변형

- `text`: 라벨 글자입니다. 필수입니다.
- `showEssential`: 켜면 글자 뒤에 `*`가 붙습니다. 기본은 꺼짐입니다.
- `htmlFor`: 연결할 입력창의 `id`입니다.

## 예시

```jsx
const { Title, TextField } = window.GrimityDS;

function LabeledField() {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-8)", maxWidth: 480 }}>
      <Title text="링크 주소" showEssential htmlFor="link-url" />
      <TextField id="link-url" placeholder="https://www.grimity.com" />
    </div>
  );
}
```

## 주의

- 글자 모양은 컴포넌트가 정합니다. 크기나 굵기는 바꾸지 마세요.
