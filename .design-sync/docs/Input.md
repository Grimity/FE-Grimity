라벨, 필수 표시, 안내 문구, 글자 수를 한꺼번에 갖춘 입력 필드 묶음입니다. 폼 화면의 기본 입력 단위로 씁니다.

## 언제 쓰나요

- 폼에서 라벨이 있는 입력 한 칸을 만들 때 씁니다. 라벨과 안내 문구를 직접 배치할 필요가 없습니다.
- `Input`은 `TextField`, `TextArea`, `MentionTextField` 중 하나를 `Title`(라벨)과 `HelperText`(안내 문구)로 감싼 래퍼입니다. 실제 입력창은 `inputType`으로 고릅니다.
- 라벨이 필요 없는 검색창은 `TextField`를 바로 쓰세요.

## 변형

- `inputType`: `"textfield"`(기본), `"textarea"`, `"mention"`. 고른 종류에 맞는 props만 읽습니다.
  - `"textfield"`: `textFieldProps`에 `TextField`의 props를 넘깁니다.
  - `"textarea"`: `textAreaProps`에 `TextArea`의 props를 넘깁니다. `maxCount`가 필수입니다.
  - `"mention"`: `mentionTextFieldProps`에 `MentionTextField`의 props를 넘깁니다. `mentionItems`가 필수입니다.
- `label`: 입력창 위의 라벨입니다. `showEssential`을 켜면 라벨 뒤에 `*`가 붙습니다.
- `layout`: `"default"`(기본)는 라벨이 위, `"horizontal"`은 라벨과 입력창이 가로로 놓입니다.
- `helperMessage`, `helperStatus`: 입력창 아래 안내 문구와 상태입니다. `helperStatus`는 `"default"`(기본), `"error"`, `"success"`입니다.
- `maxCount`: 안내 문구 줄 오른쪽에 `현재/최대` 글자 수를 보여 줍니다. 입력을 막지는 않으니 입력창 props에도 `maxCount`를 넘기세요.
- `button`: 입력창 오른쪽에 붙는 버튼입니다.
- `replyTo`: `{ id, nickname }`을 넘기면 입력창 위에 `닉네임님에게 답장` 줄이 나옵니다.

## 예시

```jsx
const { Input, OutlinedButton } = window.GrimityDS;

function NicknameField() {
  const [name, setName] = React.useState("");
  const tooShort = name.length > 0 && name.length < 2;
  return (
    <div style={{ maxWidth: 480 }}>
      <Input
        label="닉네임"
        showEssential
        helperMessage={tooShort ? "2자 이상 입력해주세요." : undefined}
        helperStatus={tooShort ? "error" : "default"}
        maxCount={12}
        textFieldProps={{
          maxCount: 12,
          placeholder: "닉네임을 입력해주세요.",
          value: name,
          onChange: (e) => setName(e.target.value),
        }}
        button={<OutlinedButton size="large">중복 확인</OutlinedButton>}
      />
    </div>
  );
}
```

## 주의

- `helperStatus="error"`이면 입력창의 `status`도 자동으로 `"error"`가 됩니다. `"success"`는 안내 문구에만 적용되고 입력창 테두리는 그대로입니다.
