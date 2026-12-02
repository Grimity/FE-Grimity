켜고 끄는 스위치입니다. 설정 화면에서 알림 같은 옵션을 바로 켜고 끌 때 씁니다.

## 언제 쓰나요

- 누르면 즉시 적용되는 켜짐과 꺼짐 설정에 씁니다. 예를 들어 알림 받기, 공개 여부입니다.
- 여러 항목에서 골라 두었다가 나중에 제출하는 선택은 `CheckBox`를 쓰세요.
- 여러 개 중 하나만 고르는 선택은 `RadioButton`을 쓰세요.
- 스위치 옆 설명 글자는 직접 배치하세요. 컴포넌트에는 라벨이 없습니다.

## 변형

- `checked`: 켜짐 여부입니다. 켜지면 초록 배경이 되고 손잡이가 오른쪽으로 갑니다. 기본은 꺼짐입니다.
- `disabled`: 흐려지고 누를 수 없습니다.
- `onClick`: 상태를 직접 바꿔 주는 제어형입니다. `checked`를 상태로 관리하세요.
- 버튼의 다른 HTML 속성(`aria-label`, `id`, `style` 등)도 그대로 전달됩니다.

## 예시

```jsx
const { Toggle } = window.GrimityDS;

function NotificationSetting() {
  const [on, setOn] = React.useState(true);
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 280 }}>
      <span style={{ color: "var(--text-gray-bold)" }}>댓글 알림</span>
      <Toggle checked={on} onClick={() => setOn(!on)} aria-label="댓글 알림" />
    </div>
  );
}
```

```jsx
const { Toggle } = window.GrimityDS;

function LockedSetting() {
  return <Toggle checked disabled aria-label="필수 알림" />;
}
```

## 주의

- 크기는 39px 너비, 24px 높이로 고정입니다. `size` prop은 없습니다.
- `onClick`을 넘기지 않으면 눌러도 모양이 바뀌지 않습니다.
