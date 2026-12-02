밑줄로 선택을 표시하는 페이지 탭 항목입니다. 같은 화면 안에서 내용을 바꿔 보여 줄 때 씁니다.

## 언제 쓰나요

- 게시판의 전체, 질문, 피드백이나 랭킹의 주간, 월간처럼 한 화면의 보기를 바꾸는 탭에 씁니다.
- 선택된 탭은 글자가 진해지고 아래에 밑줄이 생깁니다. 선택되지 않은 탭은 옅은 회색 글자입니다.
- 이름 옆에 개수를 붙일 수 있습니다. 선택된 탭의 개수는 브랜드 초록으로 바뀝니다.
- 알약 모양 필터는 `Category`, 회색 트랙 안의 분할 탭은 `CommissionTab`을 쓰세요.
- 항목 하나만 그리는 컴포넌트입니다. 여러 개를 가로로 나열하고 선택된 인덱스는 직접 관리하세요.

## 변형

- `size`: `"lg"`(기본), `"md"`, `"sm"`(모바일용)
- `active`: 선택 상태입니다. 기본은 `false`입니다.
- `title`: 탭 이름입니다. 꼭 넘겨야 합니다.
- `showNumber`, `number`: 이름 옆에 개수를 보여 줍니다. `showNumber`의 기본은 `true`라서 `number`가 없으면 빈 칸이 생깁니다. 개수가 없는 탭에는 `showNumber={false}`를 넘기세요.
- `onClick`: 탭을 눌렀을 때 호출됩니다.

## 예시

```jsx
const { Tab } = window.GrimityDS;

function FeedTabs() {
  const [active, setActive] = React.useState(0);
  const tabs = [
    { title: "전체", number: 128 },
    { title: "일러스트", number: 52 },
    { title: "만화", number: 34 },
  ];

  return (
    <div
      role="tablist"
      style={{
        display: "flex",
        alignItems: "center",
        borderBottom: "1px solid var(--border-gray-subtle)",
      }}
    >
      {tabs.map((tab, index) => (
        <Tab
          key={tab.title}
          size="lg"
          active={active === index}
          title={tab.title}
          number={tab.number}
          onClick={() => setActive(index)}
        />
      ))}
    </div>
  );
}
```

```jsx
const { Tab } = window.GrimityDS;

function RankingPeriod() {
  const [mode, setMode] = React.useState("week");

  return (
    <div style={{ display: "flex", borderBottom: "1px solid var(--border-gray-subtle)" }}>
      <Tab title="주간" showNumber={false} active={mode === "week"} onClick={() => setMode("week")} />
      <Tab title="월간" showNumber={false} active={mode === "month"} onClick={() => setMode("month")} />
    </div>
  );
}
```

## 주의

- 탭 줄 아래의 회색 선은 컴포넌트에 들어 있지 않습니다. 감싸는 요소에 `display: flex`와 `border-bottom: 1px solid var(--border-gray-subtle)`을 주세요.
