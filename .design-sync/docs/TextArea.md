여러 줄 글을 받는 입력창입니다. 설명, 신고 사유, 본문처럼 긴 글에 씁니다.

## 언제 쓰나요

- 여러 줄 글에 씁니다. 한 줄 입력은 `TextField`를 쓰세요.
- 라벨과 안내 문구가 필요하면 `Input`에서 `inputType="textarea"`로 감싸세요.
- `maxCount`는 필수입니다. 오른쪽 아래에 `현재/최대` 글자 수가 항상 보이고 입력도 그 길이로 막힙니다.

## 변형

- `variant`: `"default"`(기본), `"underline"`, `"text"`, `"sm"`
  - `"default"`: 테두리가 있는 상자입니다.
  - `"underline"`: 아래 선만 있습니다. 글쓰기 본문에 씁니다.
  - `"text"`: 테두리와 선이 없는 글자 입력창입니다.
  - `"sm"`: 높이 100px에 작은 글자를 쓰는 상자입니다.
- `status`: `"default"`(기본), `"error"`, `"disabled"`. `TextField`와 달리 `"success"`는 없습니다.
- `autoResize`: 켜면 글이 늘어나는 만큼 높이가 커지고 크기 조절 손잡이가 사라집니다. 기본은 꺼짐입니다.
- `placeholder`, `value`, `defaultValue`, `onChange`, `rows`, `name` 같은 `<textarea>` 속성을 그대로 받습니다.

## 예시

```jsx
const { TextArea } = window.GrimityDS;

function ContentField() {
  const [content, setContent] = React.useState("");
  return (
    <div style={{ maxWidth: 560 }}>
      <TextArea
        variant="underline"
        maxCount={500}
        placeholder="내용을 입력해주세요."
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />
    </div>
  );
}
```

```jsx
const { Input } = window.GrimityDS;

function ReportReason() {
  const [reason, setReason] = React.useState("");
  return (
    <div style={{ maxWidth: 560 }}>
      <Input
        label="신고 사유"
        showEssential
        inputType="textarea"
        textAreaProps={{
          maxCount: 300,
          placeholder: "자세한 내용을 적어 주세요.",
          value: reason,
          onChange: (e) => setReason(e.target.value),
        }}
      />
    </div>
  );
}
```

## 주의

- `Input` 안에 넣을 때도 `textAreaProps`에 `maxCount`를 꼭 넘기세요. 타입이 필수로 요구합니다.
- 오류 문구는 `TextArea`에 없습니다. `status="error"`는 테두리와 배경 색만 바꿉니다.
