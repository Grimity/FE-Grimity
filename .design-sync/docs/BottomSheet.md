화면 아래에서 올라오는 시트입니다. 모바일에서 선택지나 짧은 폼을 보여줄 때 씁니다.

## 언제 쓰나요

- 모바일 화면에서 메뉴, 공유, 링크 추가 같은 보조 흐름에 씁니다.
- 데스크톱에서 같은 내용은 `Modal`로 보여주세요. 앱도 화면 폭에 따라 둘을 바꿔 씁니다.
- 더보기 버튼에 붙는 메뉴는 `ActionMenu`의 `displayMode="bottomSheet"`가 이 시트를 씁니다.
- 가운데에 뜨는 짧은 확인은 `Alert`나 `ConfirmDialog`를 쓰세요.

## 변형

- `isOpen`, `onClose`: 열림 상태는 호출하는 쪽이 갖습니다. `isOpen`이 `false`면 아무것도 그리지 않습니다. 배경을 누르거나 Esc를 눌러도 `onClose`가 불립니다.
- `title`: 헤더 제목입니다.
- `showCloseIcon`: 헤더 오른쪽에 닫기(X) 버튼을 둡니다.
- `showArrow`와 `onBack`: 둘을 함께 넘겨야 왼쪽에 뒤로가기 화살표가 생깁니다.
- `buttonType`: `"double"`, `"primary"`, `"secondary"`는 하단 버튼을 그립니다. 라벨과 핸들러 props는 `Modal`과 같습니다. `"tertiary"`나 생략이면 버튼이 없습니다.
- `exceed`: `true`면 `buttonType`과 상관없이 하단 버튼을 숨깁니다.

## 예시

```jsx
const { BottomSheet, SolidButton } = window.GrimityDS;

function ShareSheetDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)" }}>
      <SolidButton onClick={() => setOpen(true)}>공유하기</SolidButton>
      <BottomSheet
        isOpen={open}
        onClose={() => setOpen(false)}
        title="공유하기"
        showCloseIcon
        buttonType="primary"
        primaryLabel="링크 복사"
        onPrimary={() => setOpen(false)}
      >
        이 그림의 링크를 복사해서 공유하세요.
      </BottomSheet>
    </div>
  );
}
```

## 주의

- 배경은 `position: fixed`로 화면 전체를 덮고, 시트는 아래쪽에 붙습니다. 열려 있는 동안 뒤 화면 스크롤이 막힙니다.
- 시트 높이는 최대 460px 또는 화면의 90%입니다. 넘치는 내용은 본문에서 스크롤됩니다.
- `secondary` 구성에는 `secondaryDisabled`가 없습니다. 비활성화가 필요하면 `double`을 쓰세요.
