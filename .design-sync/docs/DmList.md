DM 대화 목록의 한 줄입니다. 상대 프로필, 마지막 메시지, 시간, 안 읽은 수를 보여줍니다.

## 언제 쓰나요

- DM 목록 화면에서 대화방 하나마다 `DmList` 하나를 씁니다.
- 대화방 안의 말풍선은 `ChatBubble`을 쓰세요.
- 일반 사용자 목록은 `UserItem`을 쓰세요.

## 변형

- `nickname`, `avatarUrl`: 상대 이름과 프로필 사진입니다. `avatarUrl`이 없으면 기본 아바타가 나옵니다.
- `text`: 마지막 메시지입니다. `text`가 비어 있고 `hasImage`가 `true`면 `이미지`라고 나옵니다.
- `date`: `Date` 또는 문자열입니다. 문자열은 그대로 보여줍니다. `Date`는 7일 미만이면 `3시간 전` 같은 상대 표기, 7일 이상이면 `MM월 dd일` 형식으로 바뀝니다.
- `showNew`, `count`: `showNew`가 `true`이고 `count`가 0보다 크면 오른쪽에 숫자 배지가 나옵니다.
- `active`: 현재 열려 있는 대화방으로 강조합니다.
- `showCheck`, `checked`, `onCheck`: 왼쪽에 체크박스를 보여줍니다. 선택 모드에서 씁니다. `onCheck`는 바뀔 다음 값(`boolean`)을 받습니다.
- `searchKeyword`: 닉네임과 메시지에서 일치하는 글자를 강조합니다.
- `onClick`: 줄을 눌렀을 때 호출합니다.

## 예시

```jsx
const { DmList } = window.GrimityDS;

function DmInbox() {
  return (
    <div style={{ width: 360, background: "var(--surface-base)" }}>
      <DmList
        active
        nickname="그리미"
        avatarUrl="https://picsum.photos/id/64/200/200"
        text="안녕하세요. 그림 잘 봤어요."
        date="3시간 전"
        showNew
        count={2}
      />
      <DmList
        nickname="수채화"
        avatarUrl="https://picsum.photos/id/65/200/200"
        hasImage
        date="어제"
      />
      <DmList nickname="연필" text="다음에 또 이야기해요." date="12월 01일" />
    </div>
  );
}
```

## 주의

- 너비는 부모를 꽉 채웁니다. 부모 너비를 정해 주세요.
- 키보드로는 Enter 키만 `onClick`을 호출합니다.
