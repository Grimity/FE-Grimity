입력창 아래에 붙는 안내 문구와 글자 수입니다. 오류나 성공 메시지를 한 줄로 알릴 때 씁니다.

## 언제 쓰나요

- 입력창 바로 아래에 안내, 오류, 성공 문구를 보여 줄 때 씁니다.
- `Input`을 쓰면 `helperMessage`와 `helperStatus`로 이미 들어 있습니다. 직접 `TextField` 같은 입력창과 조합할 때만 따로 쓰세요.
- `message`와 글자 수(`currentCount`, `maxCount`)가 모두 없으면 아무것도 그려지지 않습니다.

## 변형

- `status`: `"default"`(기본), `"error"`, `"success"`
  - `"default"`: 아이콘 없이 기본 글자색 문구입니다.
  - `"error"`, `"success"`: 문구 앞에 아이콘이 붙고 색이 바뀝니다. `"error"`는 스크린 리더에 바로 알려집니다.
- `message`: 안내 문구입니다.
- `currentCount`, `maxCount`: 둘 다 넘겨야 오른쪽에 `현재/최대`가 나옵니다.

## 예시

```jsx
const { TextField, HelperText } = window.GrimityDS;

function EmailField() {
  const [email, setEmail] = React.useState("");
  const invalid = email.length > 0 && !email.includes("@");
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "var(--spacing-8)", maxWidth: 480 }}>
      <TextField
        placeholder="이메일을 입력해주세요."
        status={invalid ? "error" : "default"}
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <HelperText
        status={invalid ? "error" : "default"}
        message={invalid ? "올바른 이메일 형식이 아닙니다." : "로그인에 쓰는 이메일입니다."}
        currentCount={email.length}
        maxCount={40}
      />
    </div>
  );
}
```

## 주의

- `status="error"`나 `"success"`의 아이콘은 같은 모양입니다. 색으로 상태를 구분합니다.
