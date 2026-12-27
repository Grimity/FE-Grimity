# 그림 상세

그림 한 장의 이미지, 제목, 설명, 태그, 작가를 보고 좋아요와 댓글을 남기는 화면이다. 주소는 `/feeds/<id>`다.

## Sub-features

- `open-direct`: 주소로 바로 열면 제목, 설명, 작가가 보인다.
- `open-from-home`: 홈의 카드를 눌러 연다.
- `description-links`: 설명에 쓴 `https://`와 `www.` 주소가 링크가 된다.
- `like`: 하트를 누르면 좋아요가 저장된다.
- `missing`: 없는 그림의 주소로 들어오면 홈으로 간다.

## How to get to it (user POV)

- 홈, 랭킹, 검색, 프로필의 그림 카드를 누른다.
- 팔로잉 화면에서 그림을 누른다.
- 공유받은 링크를 연다.

## Driving it with verify.mjs

Preconditions:

- `node $V doctor`가 모두 `정상`이다.

- **전부 돌리기.** `node $V drive feed-detail`과 `node $V drive feed-detail --mobile`. 여정 다섯 개가 모두 통과한다.
- **주소로 열기.** `node $V drive feed-detail --only open-direct`. `검증용 기본 그림`, `기본 설명입니다`, `검증작가`가 보인다.
- **홈에서 열기.** `node $V drive feed-detail --only open-from-home`. 홈의 카드를 누르면 같은 그림의 상세로 간다.
- **설명의 링크.** `node $V drive feed-detail --only description-links`. 링크 두 개의 주소가 `https://example.com/process`, `https://www.example.com/shop`이다.
- **좋아요.** `node $V drive feed-detail --only like`. `PUT /feeds/<id>/like` 요청이 한 번 나가고 저장된 그림에 좋아요 한 개가 남는다.
- **없는 그림.** `node $V drive feed-detail --only missing`. 주소가 `/`로 바뀐다.

랭킹, 검색, 프로필, 팔로잉에서 들어가는 길은 여정이 없다. 그 카드를 바꿨으면 `browser.mjs`로 직접 확인한다.

## Gotchas

- 하트 버튼에는 이름이 없어 `actionStat` 클래스 안의 첫 버튼으로 찾는다.
- 자기 그림에는 좋아요가 눌리지 않는다. `viewer`로 `author`의 그림을 연다.
- 상세 조회가 500으로 끝나면 안내 없이 본문이 비어 있다. 화면이 비면 `result.json`의 `apiRequests`에서 상태 코드를 먼저 본다.
- 화면 안내용 메타 정보는 서버 렌더링이 로그인 없이 따로 요청한다. 그 요청은 여정의 상태가 아니라 기본 상태를 읽으므로, 여정에서 바꾼 제목이 `<title>`에는 나오지 않는다.
