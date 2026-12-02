잠깐 떴다 사라지는 알약 모양 안내 메시지입니다. 동작 결과를 가볍게 알릴 때 씁니다.

## 언제 쓰나요

- 저장했어요, 링크를 복사했어요, 오류가 났어요처럼 흐름을 막지 않는 결과 안내에 씁니다.
- 사용자가 꼭 확인하거나 선택해야 하면 `Alert`나 `ConfirmDialog`를 쓰세요.
- 화면 위쪽에 쌓아 보여주는 일은 호출하는 쪽의 몫입니다. 앱은 `ToastContainer`가 `position: fixed` 컨테이너에 여러 개를 세로로 쌓습니다.

## 변형

- `type`: `"Default"`(기본, 아이콘 없음), `"Positive"`(성공), `"Negative"`(오류), `"Cautionary"`(주의), `"Info"`(정보)입니다. 첫 글자가 대문자입니다. `Default` 외에는 왼쪽에 상태 색 아이콘이 붙습니다.
- `text`: 메시지입니다. 필수입니다.
- `duration`: 보이는 시간(ms)입니다. 생략하면 2000입니다. `null`을 주면 사라지지 않습니다.
- `onClose`: 나타나는 데 0.2초, 보이는 시간, 사라지는 데 0.2초가 지나면 불립니다. 이때 부모가 `Toast`를 지워야 합니다.

## 예시

```jsx
const { Toast, OutlinedButton } = window.GrimityDS;

function CopyLinkToast() {
  const [visible, setVisible] = React.useState(false);
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", padding: "var(--spacing-24)", display: "flex", flexDirection: "column", alignItems: "center", gap: "var(--spacing-16)" }}>
      <OutlinedButton onClick={() => setVisible(true)}>링크 복사</OutlinedButton>
      {visible && (
        <Toast
          type="Positive"
          text="링크를 복사했어요"
          onClose={() => setVisible(false)}
        />
      )}
    </div>
  );
}
```

## 주의

- `Toast` 자체에는 위치 스타일이 없습니다. 흐름 안에 들어가는 알약 하나일 뿐입니다. 화면 위쪽에 띄우려면 `position: fixed`인 컨테이너를 직접 만들어 감싸세요.
- 열림 상태 prop이 없습니다. 그릴 때 나타나고 `onClose`에서 지우지 않으면 투명한 채로 남습니다.
- 글자는 12px 한 줄 스타일입니다. 긴 문장은 피하세요.
