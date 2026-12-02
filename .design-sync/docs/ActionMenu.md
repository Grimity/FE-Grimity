더보기 버튼 같은 트리거에 붙는 동작 메뉴입니다. 화면 폭에 따라 드롭다운이나 하단 시트로 보여줍니다.

## 언제 쓰나요

- 글이나 댓글의 더보기(`dotmenu`) 버튼에서 공유, 수정, 삭제를 고르게 할 때 씁니다.
- 데스크톱은 `displayMode="menu"`, 모바일은 `"bottomSheet"`로 넘기세요. 앱도 화면 폭으로 둘을 바꿉니다.
- 열림 상태를 호출하는 쪽이 갖습니다. 트리거가 알아서 열어 주는 메뉴는 `Menu`입니다.
- `Menu`는 트리거를 직접 감싸 상태까지 관리하고, `ActionMenu`는 `open`과 `onOpenChange`를 받고 하단 시트 모드를 갖습니다.

## 변형

- `items`: `{ label, onClick, danger, selected, borderBottom }` 배열입니다. `label`이 키라서 겹치지 않게 하세요.
- `children`: 메뉴를 여는 트리거입니다. 클릭하면 `open`을 뒤집는 일은 트리거의 `onClick`에서 직접 하세요.
- `open`, `onOpenChange`: 둘 다 필수입니다. 항목을 고르면 `onOpenChange(false)`가 먼저 불리고 그다음 항목의 `onClick`이 불립니다.
- `displayMode`: `"menu"`(기본)는 트리거 아래 드롭다운, `"bottomSheet"`는 닫기 버튼이 있는 하단 시트입니다.
- `align`: `"right"`(기본)와 `"left"`입니다. `"menu"` 모드의 드롭다운 정렬만 바꿉니다.

## 예시

```jsx
const { ActionMenu, IconButton, Icon } = window.GrimityDS;

function PostMoreMenu() {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)", display: "flex", justifyContent: "flex-end", height: 200 }}>
      <ActionMenu
        items={[
          { label: "공유하기", onClick: () => {} },
          { label: "수정하기", onClick: () => {}, borderBottom: true },
          { label: "삭제하기", onClick: () => {}, danger: true },
        ]}
        open={open}
        onOpenChange={setOpen}
        displayMode="menu"
      >
        <IconButton
          variant="sm"
          icon={<Icon name="dotmenu" size={20} />}
          onClick={() => setOpen((prev) => !prev)}
          aria-label="더보기"
        />
      </ActionMenu>
    </div>
  );
}
```

## 주의

- `"menu"` 모드의 드롭다운은 `position: absolute`입니다. 바깥을 누르거나 Esc를 누르면 닫힙니다.
- `"bottomSheet"` 모드는 `BottomSheet`를 쓰므로 `position: fixed` 배경이 화면을 덮습니다. 이 모드는 `label`과 `onClick`만 씁니다. `danger`, `selected`, `borderBottom`은 반영되지 않습니다.
