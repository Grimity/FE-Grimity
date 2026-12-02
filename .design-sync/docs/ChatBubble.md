DM 대화의 말풍선 하나입니다. 텍스트, 이미지, 인용 답장, 좋아요 표시를 한 번에 담습니다.

## 언제 쓰나요

- DM 대화 화면에서 메시지 하나마다 `ChatBubble` 하나를 씁니다.
- 대화 목록의 한 줄(상대 프로필, 마지막 메시지)은 `DmList`를 쓰세요.
- 메시지 입력창은 `DmInput`을 쓰세요.

## 변형

- `variant`: `"others"`(기본)는 상대가 보낸 메시지로 왼쪽에 붙고, `"mine"`은 내가 보낸 메시지로 오른쪽에 붙습니다.
- `text`: 말풍선 안의 글자입니다.
- `images`: 이미지 주소 배열입니다. 격자로 배치되고, 5장 이상이면 5장 배치와 같은 격자를 씁니다. `text`와 함께 있으면 이미지 아래에 말풍선이 따로 나옵니다.
- `replyTo`: `{ target, text }`입니다. 말풍선 위에 인용 미리보기가 나옵니다. `target`이 `"나"`면 `나에게 답장`, 아니면 `{target}님에게 답장`이라고 표시합니다.
- `isLiked`: 말풍선에 하트 배지가 붙습니다.
- `isHovered`: 좋아요와 답장 버튼이 나옵니다. 호버를 직접 흉내 내려면 `true`로 넘기세요.
- `isPending`: 전송 중 상태입니다. `variant="mine"`이고 `text`가 있을 때만 아이콘이 붙습니다.
- `showSlide`: 말풍선 옆에 답장 버튼을 보여줍니다.

## 예시

```jsx
const { ChatBubble } = window.GrimityDS;

function Conversation() {
  return (
    <div style={{ width: 360, display: "flex", flexDirection: "column", gap: "var(--spacing-8)", padding: "var(--spacing-16)", background: "var(--surface-base)" }}>
      <ChatBubble text="안녕하세요. 그림 잘 봤어요." />
      <ChatBubble variant="mine" text="감사합니다." isLiked />
      <ChatBubble
        variant="mine"
        text="이 장면을 그릴 때 참고한 자료가 있어요."
        replyTo={{ target: "그리미", text: "안녕하세요. 그림 잘 봤어요." }}
      />
      <ChatBubble images={["https://picsum.photos/id/64/200/200", "https://picsum.photos/id/65/200/200"]} />
    </div>
  );
}
```

## 주의

- 반드시 세로 flex 컨테이너(`display: flex`, `flex-direction: column`) 안에 두세요. `align-self`로 스스로 좌우에 붙기 때문에, flex가 아닌 부모에서는 정렬되지 않습니다.
- 말풍선 최대 너비는 부모 너비에서 72px을 뺀 값입니다. 부모 너비를 정해 주세요.
- 클릭 가능한 인용 미리보기와 이미지는 `onReplyClick`, `onImageClick`을 넘겼을 때만 버튼처럼 동작합니다.
