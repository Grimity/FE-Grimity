왼쪽에 글자, 오른쪽에 토글이나 체크 같은 컨트롤이 있는 한 줄짜리 설정 항목입니다.

## 언제 쓰나요

- 설정 화면에서 켜고 끄는 옵션 한 줄에 씁니다. 예: 알림 받기, 공개 여부.
- 글자가 왼쪽, 컨트롤이 오른쪽 끝에 놓입니다. 높이는 52px이고 너비는 부모를 꽉 채웁니다.
- 컨트롤이 글자 왼쪽에 오는 목록 선택지는 `ListItem`의 `checkBox`, `radio`, `checkMark` 타입을 쓰세요.
- `ControlItem`은 선택 상태를 직접 갖지 않습니다. `active`로 켜짐 여부를 넘기세요.

## 변형

- `type`: 오른쪽 컨트롤의 종류입니다. 기본은 `"toggle"`입니다.
  - `"toggle"`: 스위치
  - `"checkBox"`: 체크박스
  - `"radio"`: 라디오 버튼
  - `"checkMark"`: 체크 표시
- `variant`: 글자 스타일입니다. `"normal"`(기본)은 Label 2, `"bold"`는 Subtitle 1입니다.
- `active`: 컨트롤이 켜진 상태입니다.
- `disabled`: 글자가 옅어지고 누를 수 없습니다.
- `text`: 왼쪽에 나오는 글자입니다.

## 예시

```jsx
const { ControlItem } = window.GrimityDS;

function NotificationSettings() {
  const [push, setPush] = React.useState(true);
  const [email, setEmail] = React.useState(false);
  return (
    <div style={{ width: 360, padding: "0 var(--spacing-16)", background: "var(--surface-base)" }}>
      <ControlItem variant="bold" text="푸시 알림" active={push} onClick={() => setPush(!push)} />
      <ControlItem text="이메일 알림" active={email} onClick={() => setEmail(!email)} />
      <ControlItem text="마케팅 정보 수신" disabled />
    </div>
  );
}
```

## 주의

- 클릭 처리는 `onClick`으로 합니다. `index.d.ts`에는 나오지 않지만 소스는 `onClick`을 받고, Enter와 Space 키에도 같은 동작을 합니다.
- `disabled`이면 `onClick`이 호출되지 않습니다.
