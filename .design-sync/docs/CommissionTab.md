회색 트랙 안에서 나란히 쓰는 분할 탭 항목입니다. 같은 폭의 탭 몇 개 중 하나를 고를 때 씁니다.

## 언제 쓰나요

- 정보, 포트폴리오, 후기처럼 서너 개 이하의 짧은 탭을 한 줄에 꽉 채워 보여 줄 때 씁니다.
- 선택된 탭은 흰 배경에 초록 테두리가 생기고 글자가 굵어집니다. 선택되지 않은 탭은 트랙과 같은 회색입니다.
- 이름에 개수를 붙일 수는 없습니다. 개수가 필요하면 `Tab`이나 `Category`를 쓰세요.
- 밑줄로 구분하는 페이지 탭은 `Tab`을 쓰세요.
- 항목 하나만 그리는 컴포넌트입니다. 여러 개를 나열하고 선택된 인덱스는 직접 관리하세요.

## 변형

- `size`: `"lg"`(기본), `"md"`, `"sm"`. 글자 크기만 달라지고 높이는 모두 48px입니다.
- `active`: 선택 상태입니다. 기본은 `false`입니다.
- `title`: 탭 이름입니다. 꼭 넘겨야 합니다.
- `onClick`: 탭을 눌렀을 때 호출됩니다.

## 예시

```jsx
const { CommissionTab } = window.GrimityDS;

function CommissionTabs() {
  const [active, setActive] = React.useState(0);
  const tabs = ["정보", "포트폴리오", "후기"];

  return (
    <div
      role="tablist"
      style={{
        display: "flex",
        alignItems: "center",
        width: 400,
        borderRadius: "var(--radius-sm)",
        background: "var(--surface-gray-subtler)",
      }}
    >
      {tabs.map((title, index) => (
        <CommissionTab
          key={title}
          size="lg"
          active={active === index}
          title={title}
          style={{ flex: 1, whiteSpace: "nowrap" }}
          onClick={() => setActive(index)}
        />
      ))}
    </div>
  );
}
```

## 주의

- 회색 트랙은 컴포넌트에 들어 있지 않습니다. 감싸는 요소에 `--surface-gray-subtler` 배경과 `--radius-sm` 반경을 주고 `display: flex`로 만드세요.
- 탭이 트랙을 나눠 채우게 하려면 각 탭에 `flex: 1`을 주세요.
