# 팔로잉

팔로우한 작가의 새 그림을 큰 카드로 이어서 보는 화면이다. 주소는 `/following`이다.

## Sub-features

- `list`: 팔로우한 작가의 그림만 나오고, 설명의 주소는 링크가 된다.
- `load-more`: 아래로 내리면 다음 쪽이 이어진다.
- `empty`: 팔로우가 없으면 `팔로우한 작가가 없어요`가 나온다.
- `logged-out`: 로그인하지 않으면 로그인 화면으로 가고, 돌아올 주소가 붙는다.

## How to get to it (user POV)

- PC 왼쪽 메뉴의 `팔로잉`을 누른다.
- 모바일 메뉴에서 `팔로잉`을 누른다.
- `/following` 주소를 연다.

## Driving it with verify.mjs

Preconditions:

- `node $V doctor`가 모두 `정상`이다.

- **전부 돌리기.** `node $V drive following`과 `node $V drive following --mobile`. 여정 네 개가 모두 통과한다.
- **목록.** `node $V drive following --only list`. `GET /feeds/following` 요청이 나가고 `검증용 기본 그림`, `검증용 링크 그림`, `검증용 여러 장 그림` 순서로 나온다. 팔로우하지 않은 `검증용 관람객 그림`은 가장 새 그림인데도 나오지 않는다. `검증용 링크 그림`의 설명에 링크가 두 개 있다.
- **이어 보기.** `node $V drive following --only load-more`. 아래로 내리면 `cursor`가 붙은 요청이 나가고 `검증용 오래된 그림`이 나온다.
- **팔로우 없음.** `node $V drive following --only empty`. 빈 화면 안내가 나온다.
- **로그아웃 상태.** `node $V drive following --only logged-out`. 주소가 `/login?redirect=%2Ffollowing`으로 바뀐다.

여정은 `/following`을 주소로 연다. 메뉴를 바꿨으면 `browser.mjs`로 직접 누른다.

## Gotchas

- 목록은 세 개씩 온다. 화면이 길어 첫 쪽만으로 스크롤이 끝나지 않으면 다음 쪽 요청이 나가지 않는다.
- 카드의 제목은 `h2`다. 다른 화면의 카드는 제목이 `p`라서 같은 방법으로 찾지 못한다.
