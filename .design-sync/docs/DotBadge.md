다른 요소의 모서리에 붙는 알림 점입니다. 새 소식이 있다는 표시만 하고 개수는 말하지 않습니다.

## 언제 쓰나요

- 종 아이콘, 메뉴 항목처럼 읽지 않은 알림이 있다는 신호만 주면 될 때 씁니다.
- 감싼 요소의 모서리에 빨간 점이 붙습니다. 점에는 흰 테두리가 있어 배경과 구분됩니다.
- 개수를 보여 줘야 하면 `NumberBadge`를 쓰세요.
- 감싸는 컴포넌트입니다. 점을 붙일 요소를 `children`으로 넘기세요.

## 변형

- `size`: `"xSmall"`(6px), `"small"`(8px, 기본), `"medium"`(10px)
- `position`: `"topRight"`(기본), `"topLeft"`, `"bottomRight"`, `"bottomLeft"`
- `children`: 점을 붙일 요소입니다. 꼭 넘겨야 합니다.

## 예시

```jsx
const { DotBadge, IconButton, Icon } = window.GrimityDS;

function NotificationButton({ hasUnread }) {
  const button = (
    <IconButton variant="outlined" icon={<Icon name="bell" size={20} />} aria-label="알림" />
  );

  return hasUnread ? <DotBadge size="small" position="topRight">{button}</DotBadge> : button;
}
```

## 주의

- 점은 `aria-hidden`입니다. 읽지 않은 알림이 있다는 사실은 감싼 요소의 `aria-label` 등으로 따로 알리세요.
- 점은 감싼 요소의 모서리 바깥쪽으로 반쯤 튀어나옵니다. 부모에 `overflow: hidden`을 주면 잘립니다.
