제목과 설명, 버튼으로 이뤄진 알림 카드입니다. 짧은 확인이나 결과 안내에 씁니다.

## 언제 쓰나요

- 삭제 확인, 작업 완료 안내처럼 한두 문장으로 끝나는 메시지에 씁니다.
- 취소와 확인만 있는 흔한 확인은 `ConfirmDialog`가 더 간단합니다. 확인 중 로딩과 닫기까지 알아서 처리합니다.
- 입력 폼이나 긴 내용은 `Modal`이나 `BottomSheet`를 쓰세요.
- 잠깐 떴다 사라지는 안내는 `Toast`를 쓰세요.

## 변형

- `variant`: `"content"`(기본)는 제목, 설명, 취소와 확인 버튼입니다. `"illust"`는 위에 성공 일러스트가 붙고 버튼 구성은 같습니다. `"normal"`은 일러스트 없이 확인 버튼 하나만 보입니다.
- `size`: `"md"`(기본, 너비 335px)와 `"xl"`(400px)입니다.
- `title`, `contentText`: 둘 다 필수입니다. 설명은 최대 2줄까지 보이고 `\n`은 줄바꿈이 됩니다.
- `primaryLabel`, `onPrimary`: 확인 버튼입니다. 필수이고 항상 보입니다. `primaryLoading`, `primaryDisabled`를 쓸 수 있습니다.
- `secondaryLabel`, `onSecondary`: 취소 버튼입니다. 둘 다 넘겨야 보이고 `"normal"`에서는 넘겨도 숨겨집니다. `secondaryDisabled`를 쓸 수 있습니다.

## 예시

```jsx
const { Alert } = window.GrimityDS;

function DeleteAlert() {
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)", background: "var(--bg-overlay-black)", display: "flex", justifyContent: "center" }}>
      <Alert
        variant="content"
        size="xl"
        title="글을 정말 삭제하시겠어요?"
        contentText="삭제한 글은 복구할 수 없어요"
        secondaryLabel="취소"
        onSecondary={() => {}}
        primaryLabel="삭제하기"
        onPrimary={() => {}}
      />
    </div>
  );
}
```

## 주의

- `Alert`는 배경과 열림 상태가 없는 카드입니다. 화면 중앙에 띄우려면 `position: fixed`에 `inset: 0`을 준 배경 요소를 직접 만들어 안에 넣으세요. 배경 색은 `--bg-overlay-black`입니다.
- 열고 닫는 상태는 호출하는 쪽에서 `React.useState`로 관리하세요.
