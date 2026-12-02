취소와 확인 두 버튼만 있는 확인 대화상자입니다. 삭제처럼 되돌릴 수 없는 동작을 묻는 데 씁니다.

## 언제 쓰나요

- 삭제, 탈퇴 같은 동작 전에 한 번 더 물을 때 씁니다.
- 확인을 누르면 `onConfirm`이 끝날 때까지 확인 버튼에 로딩이 돌고 취소는 잠깁니다. 끝나면 `onClose`가 자동으로 불립니다.
- 버튼 구성이나 일러스트를 바꾸고 싶다면 `Alert`를 쓰세요.
- 입력 폼이 필요하면 `Modal`을 쓰세요.

## 변형

- `title`: 질문 문구입니다. 필수입니다.
- `description`: 보조 설명입니다. 생략하면 빈 문자열입니다.
- `confirmLabel`: 확인 버튼 글자입니다. 필수입니다.
- `cancelLabel`: 취소 버튼 글자입니다. 생략하면 "취소"입니다.
- `onConfirm`: 동기 함수나 `Promise`를 돌려주는 함수입니다. 오류를 던지면 로딩만 풀리고 대화상자는 닫히지 않습니다.
- `onClose`: 취소를 눌렀을 때와 `onConfirm`이 성공한 뒤에 불립니다.

## 예시

```jsx
const { ConfirmDialog, OutlinedButton } = window.GrimityDS;

function DeletePostButton() {
  const [open, setOpen] = React.useState(false);
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)" }}>
      <OutlinedButton onClick={() => setOpen(true)}>글 삭제</OutlinedButton>
      {open && (
        <ConfirmDialog
          title="글을 정말 삭제하시겠어요?"
          description="삭제한 글은 복구할 수 없어요"
          confirmLabel="삭제하기"
          onConfirm={() => new Promise((resolve) => setTimeout(resolve, 800))}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
}
```

## 주의

- `isOpen` prop이 없습니다. `{open && <ConfirmDialog />}`처럼 그릴 때만 보입니다.
- 어두운 배경이 `position: fixed`로 화면 전체를 덮고 카드는 가운데에 놓입니다. 부모에 `transform`이 있으면 그 안에 갇힙니다.
- 배경을 눌러도 닫히지 않습니다. 취소 버튼이 `onClose`를 부릅니다.
