Grimity 웹의 왼쪽 주요 메뉴입니다. 홈, 랭킹, 팔로잉, 자유게시판, DM 이동과 안내 링크를 모아 둡니다.

## 언제 쓰나요

- 데스크톱과 태블릿 화면의 본문 왼쪽에 항상 붙여 둡니다. 모바일에서는 오른쪽에서 밀려 나오는 드로어가 됩니다.
- 위쪽 바는 `Gnb`가 맡습니다. 둘을 함께 놓아 앱 셸을 만드세요.
- 메뉴 항목은 고정입니다. 항목을 바꾸는 props는 없고 아래 props가 보이는 항목만 바꿉니다.

## 변형

- `isLoggedIn`: `false`(기본)면 홈, 랭킹, 자유게시판만 보입니다. `true`면 팔로잉과 DM이 더해지고 아래에 "로그아웃"이 생깁니다.
- `activeRoute`: 선택 표시할 경로입니다. `"/"`, `"/ranking"`, `"/following"`, `"/board"`, `"/direct"` 중 하나를 넘기세요. 이 시스템에서는 라우터가 항상 `/`라서 넘기지 않으면 홈이 선택됩니다.
- `hasUnreadMessages`: `true`면 DM 항목에 읽지 않은 표시가 붙습니다. 로그인했을 때만 의미가 있습니다.
- `onNavigate`: 항목을 누르면 경로 문자열과 함께 불립니다.
- `onLoginClick`, `onLogoutClick`: 로그인과 로그아웃 버튼의 핸들러입니다.
- `user`: `{ username, avatarSrc, profileUrl }`입니다. 로그인 상태의 모바일 드로어 위쪽 프로필에만 쓰입니다.
- `profileActiveItem`: `"liked"`나 `"saved"`입니다. 모바일 드로어의 "좋아요한 그림", "저장한 글" 선택 표시입니다.
- `isOpen`, `onClose`: 모바일 드로어의 열림 상태와 닫기입니다. `onClose`를 넘겨야 뒤쪽 어두운 막이 생깁니다.

## 예시

```jsx
const { Sidebar } = window.GrimityDS;

function AppShellSidebar() {
  const [route, setRoute] = React.useState("/ranking");
  return (
    <div style={{ fontFamily: "var(--font-family-primary)", display: "flex", background: "var(--surface-base)" }}>
      <Sidebar
        isLoggedIn
        user={{ username: "체리마루" }}
        hasUnreadMessages
        activeRoute={route}
        onNavigate={setRoute}
        onLogoutClick={() => {}}
      />
    </div>
  );
}
```

## 주의

- 브레이크포인트별로 모양이 달라집니다. 데스크톱은 너비 260px의 `position: sticky`, 태블릿은 너비 72px, 모바일은 `position: fixed` 드로어입니다.
- 드로어는 `isOpen`이 `true`일 때만 보입니다. 닫기는 호출하는 쪽에서 `onClose`로 처리하세요.
- 로그인하지 않은 모바일 드로어는 로고와 로그인 버튼만 보여줍니다.
- 하단의 안내, 문의 메뉴와 약관 링크는 고정 문구입니다. 데스크톱의 안내와 문의는 `Menu` 드롭다운으로 열립니다.
