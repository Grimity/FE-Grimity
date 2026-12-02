기간을 한 단계씩 넘기는 날짜 선택 막대입니다. 주간 또는 월간 랭킹처럼 기간별 목록을 볼 때 씁니다.

## 언제 쓰나요

- 랭킹이나 통계 화면에서 주 단위나 월 단위로 기준일을 바꿀 때 씁니다.
- `mode`로 두 가지 막대 중 하나를 고릅니다. 날짜를 직접 하나 고르는 달력이 아닙니다.
- 월 모드의 달력 부분은 `MonthCalendar`입니다. `DatePicker`가 월 모드에서 알아서 열어 주니 보통 따로 쓰지 않습니다.
- 선택할 수 있는 가장 이른 날짜는 2025년 3월 1일이고, 가장 늦은 날짜는 오늘입니다.

## 변형

- `mode`: 필수입니다. 타입은 `DatePickerMode`이고 값은 `"week"`와 `"month"`입니다. 이 enum은 `window.GrimityDS`로 내보내지 않으니 직접 쓸 수 없습니다. 런타임에서는 문자열 `"week"`나 `"month"`를 넘기면 됩니다.
  - `"week"`: `시작일 - 기준일` 범위(기준일이 오늘이면 `오늘`)와 이전 주, 다음 주 버튼이 나옵니다. 한 번에 7일씩 움직입니다.
  - `"month"`: `N월` 버튼과 이전 달, 다음 달 버튼이 나옵니다. `N월`을 누르면 `MonthCalendar`가 열려 연도와 달을 바로 고를 수 있습니다.
- `selectedDate`: 기준 날짜입니다. 없으면 오늘입니다.
- `onDateChange(date)`: 필수입니다. 새 기준 날짜를 돌려줍니다. 상태는 부모가 가지세요.

## 예시

```jsx
const { DatePicker } = window.GrimityDS;

function WeeklyRankingHeader() {
  const [date, setDate] = React.useState(new Date());
  return <DatePicker mode="week" selectedDate={date} onDateChange={setDate} />;
}
```

```jsx
const { DatePicker } = window.GrimityDS;

function MonthlyRankingHeader() {
  const [date, setDate] = React.useState(new Date());
  return <DatePicker mode="month" selectedDate={date} onDateChange={setDate} />;
}
```

## 주의

- `mode`가 `"week"`가 아니면 모두 월 모드로 그려집니다.
- 타입에는 `className`이 있지만 쓰이지 않습니다.
- 월 모드에서 월 이름을 누르면 모바일이면 아래 시트로, 아니면 메뉴로 달력이 열립니다.
