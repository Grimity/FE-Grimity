아이콘만 있는 동그란 버튼입니다. 툴바, 헤더, 더보기 메뉴 열기에 씁니다.

## 언제 쓰나요

- 더보기, 공유, 알림, 설정처럼 글자 없이 아이콘으로 충분한 동작에 씁니다.
- 글자가 함께 필요하면 `SolidButton`이나 `OutlinedButton`을 쓰세요.
- 화면 구석에 떠 있는 큰 버튼은 `FloatingButton`을 쓰세요.
- 좋아요, 북마크처럼 켜고 끄는 아이콘은 `Heart`, `Like`, `Bookmark`를 쓰세요.

## 변형

- `variant`: `"normal"`(32px, 기본), `"sm"`(24px), `"outlined"`(32px, 테두리), `"solid"`(32px, 진한 배경)
- `icon`: 필수입니다. `<Icon size={20} />`처럼 넘기세요.
- `badge`: 켜면 아이콘 오른쪽 위에 알림 점이 붙습니다.
- `disabled`: 아이콘이 옅어지고 누를 수 없습니다.
- `loading`: 아이콘 대신 스피너가 돌고 누를 수 없습니다.
- `aria-label`: 글자가 없으니 꼭 넘기세요. `aria-expanded`, `aria-haspopup`도 받습니다.

## 예시

```jsx
const { IconButton, Icon } = window.GrimityDS;

function HeaderActions() {
  return (
    <div style={{ display: "flex", gap: "var(--spacing-8)", alignItems: "center" }}>
      <IconButton icon={<Icon name="bell" size={20} />} badge aria-label="알림" />
      <IconButton variant="outlined" icon={<Icon name="share" size={20} />} aria-label="공유" />
      <IconButton variant="solid" icon={<Icon name="pen" size={20} />} aria-label="글쓰기" />
    </div>
  );
}
```

```jsx
const { IconButton, Icon } = window.GrimityDS;

function MoreMenuButton() {
  const [open, setOpen] = React.useState(false);
  return (
    <IconButton
      variant="sm"
      icon={<Icon name="dotmenu" size={20} />}
      aria-label="더보기"
      aria-expanded={open}
      aria-haspopup="menu"
      onClick={() => setOpen(!open)}
    />
  );
}
```

## 주의

- 모든 변형이 원형입니다. 크기는 `variant`로만 정해지고 `size` prop은 없습니다.
- `style` prop은 받지 않습니다.
