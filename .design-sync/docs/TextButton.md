배경과 테두리가 없는 글자 버튼입니다. 더보기나 보조 링크처럼 가벼운 동작에 씁니다.

## 언제 쓰나요

- 더보기, 전체 보기, 탈퇴처럼 눈에 덜 띄어야 하는 동작에 씁니다.
- 섹션 제목 옆의 "더보기" 링크로도 씁니다. 이때는 `href`를 넘기세요.
- 주된 동작은 `SolidButton`, 테두리가 있는 보조 동작은 `OutlinedButton`을 쓰세요.
- 아이콘만 있는 동작은 `IconButton`을 쓰세요.

## 변형

- `variant`: `"primary"`(초록 글자, 기본), `"assistive"`(진한 회색 글자)
- `size`: `"large"`(높이 32px), `"regular"`(기본), `"small"`. `regular`와 `small`은 높이가 글자에 맞춰집니다.
- `iconLeft`, `iconRight`: 글자 옆에 아이콘을 붙입니다. 아이콘은 `<Icon size={16} />`를 넘기세요.
- `href`: 넘기면 버튼 대신 링크로 그려집니다. 이때 `onClick`, `disabled`, `loading`은 적용되지 않습니다.
- `disabled`: 글자가 옅어지고 누를 수 없습니다.
- `loading`: 글자 앞에 스피너가 돌고 누를 수 없습니다.
- `aria-expanded`, `aria-haspopup`: 메뉴나 팝업을 여는 버튼이면 넘기세요. `href`로 링크가 되면 붙지 않습니다.

## 예시

```jsx
const { TextButton, Icon } = window.GrimityDS;

function SectionTitle() {
  return (
    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: 320 }}>
      <span style={{ fontWeight: "var(--font-weight-bold)", color: "var(--text-gray-bold)" }}>인기 그림</span>
      <TextButton
        variant="assistive"
        size="large"
        href="/popular"
        iconRight={<Icon name="chevron-right" size={16} />}
      >
        더보기
      </TextButton>
    </div>
  );
}
```

```jsx
const { TextButton } = window.GrimityDS;

function ExpandText() {
  const [open, setOpen] = React.useState(false);
  return open ? <p>전체 내용입니다.</p> : <TextButton onClick={() => setOpen(true)}>더보기</TextButton>;
}
```

## 주의

- `children`이 꼭 필요합니다. 아이콘만 쓰려면 `IconButton`을 쓰세요.
- `style` prop은 받지 않습니다.
