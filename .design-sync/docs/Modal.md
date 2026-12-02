화면 가운데에 뜨는 대화상자입니다. 입력 폼이나 긴 내용을 담는 데 씁니다.

## 언제 쓰나요

- 신고, 링크 추가처럼 입력 폼이 있는 데스크톱 대화상자에 씁니다.
- 예, 아니오만 묻는 짧은 확인은 `ConfirmDialog`나 `Alert`를 쓰세요.
- 모바일 화면에서는 같은 내용을 `BottomSheet`에 담습니다. 앱도 화면 폭에 따라 둘을 바꿔 씁니다.

## 변형

- `title`: 헤더 제목입니다. 꼭 넘기세요.
- `onClose`: 헤더 오른쪽 닫기(X) 버튼을 눌렀을 때 불립니다. 필수입니다.
- `buttonType`: 하단 버튼 구성입니다. `"double"`은 `secondaryLabel`/`onSecondary`와 `primaryLabel`/`onPrimary`를 함께 넘깁니다. `"primary"`는 `primaryLabel`/`onPrimary`만, `"secondary"`는 `secondaryLabel`/`onSecondary`만 넘깁니다. `"tertiary"`를 주거나 생략하면 하단 버튼이 없습니다.
- `primaryDisabled`, `secondaryDisabled`: 해당 버튼을 비활성화합니다.
- `onBack`: 넘기면 제목 왼쪽에 뒤로가기 화살표가 생깁니다.
- `headerRightAction`: 닫기 버튼 왼쪽에 놓을 노드입니다.
- `children`: 본문입니다. 내용이 길면 본문 영역만 스크롤됩니다.

## 예시

```jsx
const { Modal, SolidButton, TextField } = window.GrimityDS;

function ReportModalDemo() {
  const [open, setOpen] = React.useState(false);
  const [reason, setReason] = React.useState("");
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)" }}>
      <SolidButton onClick={() => setOpen(true)}>신고하기</SolidButton>
      {open && (
        <Modal
          title="신고하기"
          onClose={() => setOpen(false)}
          buttonType="double"
          secondaryLabel="닫기"
          onSecondary={() => setOpen(false)}
          primaryLabel="신고하기"
          onPrimary={() => setOpen(false)}
          primaryDisabled={reason.length === 0}
        >
          <TextField
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            placeholder="신고 사유를 입력하세요"
          />
        </Modal>
      )}
    </div>
  );
}
```

## 주의

- `isOpen` prop이 없습니다. 열려 있을 때만 `{open && <Modal />}`처럼 그려서 여닫으세요.
- 어두운 배경은 `position: fixed`로 화면 전체를 덮습니다. 부모 요소가 `transform`을 가지면 그 요소 안에 갇힙니다.
- 배경을 누르거나 Esc를 눌러도 닫히지 않습니다. 닫기는 `onClose`로만 처리합니다.
- 너비는 400px로 고정입니다.
