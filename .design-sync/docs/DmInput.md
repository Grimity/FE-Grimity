DM 화면 아래에 붙는 메시지 입력창입니다. 이미지 첨부, 답장 인용, 전송 버튼이 들어 있습니다.

## 언제 쓰나요

- DM 대화 화면의 맨 아래 입력 영역에 씁니다.
- 대화 말풍선은 `ChatBubble`을 쓰세요.
- 한 줄짜리 일반 입력은 `TextField`, 여러 줄 본문은 `TextArea`를 쓰세요.

## 변형

- `value`, `onChange`: 입력값과 변경 핸들러입니다. `onChange`는 이벤트가 아니라 문자열을 받습니다.
- `onSend`: 전송 버튼을 눌렀을 때 호출합니다. 입력이 비어 있고 첨부 이미지도 없으면 버튼이 비활성입니다.
- `isSending`: 전송 중이면 전송 버튼이 비활성입니다.
- `images`: `{ fileName, fullUrl }` 배열입니다. 입력창 위에 썸네일이 나옵니다. `onRemoveImage`를 넘기면 각 썸네일에 삭제 버튼이 생깁니다.
- `replyTo`: `{ target, text }`입니다. 입력창 위에 `{target}님에게 답장`과 미리보기가 나옵니다. `target`이 `"나"`면 `나에게 답장`입니다.
- `onImageClick`: 카메라 버튼을 눌렀을 때 호출합니다.
- `disabled`: 입력과 카메라 버튼이 막히고 안내 문구가 `더 이상 채팅이 불가능해요`로 바뀝니다.
- `placeholder`: 기본값은 `메시지 입력`입니다.

## 예시

```jsx
const { DmInput } = window.GrimityDS;

function ReplyComposer() {
  const [value, setValue] = React.useState("");
  return (
    <div style={{ width: 360, background: "var(--surface-base)" }}>
      <DmInput
        value={value}
        onChange={setValue}
        replyTo={{ target: "그리미", text: "안녕하세요. 그림 잘 봤어요." }}
        images={[{ fileName: "sketch.png", fullUrl: "https://picsum.photos/id/64/200/200" }]}
        onRemoveImage={() => {}}
      />
    </div>
  );
}
```

```jsx
const { DmInput } = window.GrimityDS;

function ClosedChat() {
  return (
    <div style={{ width: 360, background: "var(--surface-base)" }}>
      <DmInput disabled />
    </div>
  );
}
```

## 주의

- 입력창은 글자 수에 따라 높이가 40px에서 88px까지 자랍니다. 그 이상은 스크롤됩니다.
- 너비는 부모를 꽉 채웁니다. 부모 너비를 정해 주세요.
