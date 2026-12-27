# 공유

그림, 프로필, 글의 주소를 카카오톡, X, 링크 복사로 보내는 창이다. 어디서 열어도 `링크 복사하기`, `X로 공유`, `카카오톡으로 공유` 세 가지가 나온다.

## Sub-features

- `feed-header`: 그림 상세 위쪽의 공유 버튼으로 연다.
- `feed-menu`: 그림 상세 아래쪽 `더보기`의 `공유하기`로 연다.
- `profile`: 프로필 `더보기`의 `프로필 링크 공유`로 연다.
- `post`: 글 상세 `더보기`의 `공유하기`로 연다.

## How to get to it (user POV)

- 그림 상세 위쪽의 공유 아이콘을 누른다.
- 그림 상세 아래쪽 `더보기`에서 `공유하기`를 누른다.
- 프로필의 `더보기`에서 `프로필 링크 공유`를 누른다.
- 글 상세의 `더보기`에서 `공유하기`를 누른다.
- 자유게시판 목록과 내 글 목록의 메뉴에서 `공유하기`를 누른다.

## Driving it with verify.mjs

Preconditions:

- `node $V doctor`가 모두 `정상`이다.

- **전부 돌리기.** `node $V drive share`와 `node $V drive share --mobile`. 여정 네 개가 모두 통과한다.
- **그림, 위쪽 버튼.** `node $V drive share --only feed-header`. 카카오톡으로 넘기는 값에 제목, 첫 이미지, 그림 주소가 있다. X 주소와 복사한 주소도 같은 그림이다.
- **그림, 메뉴.** `node $V drive share --only feed-menu`. 위와 같은 값이다.
- **프로필.** `node $V drive share --only profile`. 작가 이름과 프로필 주소가 간다.
- **글.** `node $V drive share --only post`. 글 제목과 글 주소가 간다.

자유게시판 목록과 내 글 목록의 메뉴는 여정이 없다. 그 메뉴를 바꿨으면 `browser.mjs`로 직접 확인한다.

## Gotchas

- 카카오톡과 X로 실제로 보내지 않는다. `browser.mjs`가 `window.Kakao`와 `window.open`을 기록용으로 바꾼다. 받은 메시지의 모양은 확인되지 않는다.
- 그림 상세 위쪽의 공유 아이콘은 버튼이 아니라서 `headerActions` 클래스 안의 마지막 `div`로 찾는다.
- 공유 창은 하나를 고르면 닫힌다. 다음 방법을 보려면 다시 연다. 증거 사진은 창을 연 때와 링크를 복사한 뒤에 남는다.
- 이미지가 없는 작가와 글은 기본 이미지(`thumbnail-default.png`)가 간다.
