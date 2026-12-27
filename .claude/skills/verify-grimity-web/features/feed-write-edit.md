# 그림 올리기·수정

작가가 이미지, 제목, 내용, 태그를 넣어 그림을 올리고, 올린 그림을 고치는 화면이다. 주소는 `/write`와 `/feeds/<id>/edit`다.

## Sub-features

- `write`: 이미지, 제목, 내용을 넣기 전에는 업로드가 막혀 있고, 넣으면 올라가서 상세로 간다.
- `edit`: 상세 메뉴에서 들어가면 기존 값이 채워져 있고, 고친 값이 저장된다.
- `save-failure`: 저장이 서버 오류로 실패해도 쓴 내용이 남고, 다시 누르면 저장된다.

## How to get to it (user POV)

- PC 상단의 `그림 올리기`를 누른다.
- 모바일 홈의 `+` 버튼을 누른다.
- 자기 그림 상세의 `더보기`에서 `수정하기`를 누른다.

## Driving it with verify.mjs

Preconditions:

- `node $V doctor`가 모두 `정상`이다.
- 여정이 `author`로 로그인한다.

- **전부 돌리기.** `node $V drive feed-write-edit`와 `node $V drive feed-write-edit --mobile`.
- **올리기.** `node $V drive feed-write-edit --only write`. `POST /feeds`에 쓴 제목과 내용이 담기고, 거기 적힌 이미지가 저장소에 실제로 올라와 있다. 새 그림의 상세가 열리고, 주소로 다시 열어도 나오고, 홈 목록에도 나온다.
- **수정.** `node $V drive feed-write-edit --only edit`. `PUT /feeds/<id>`에 고친 제목과 그대로 둔 내용이 담긴다. 상세를 새로 열어도 고친 제목이 보인다.
- **저장 실패.** `node $V drive feed-write-edit --only save-failure`. 첫 저장이 500으로 실패해도 제목이 남아 있고, 두 번째 저장은 성공한다.

올리기 여정은 `/write`를 주소로 연다. `그림 올리기`와 `+` 버튼을 바꿨으면 `browser.mjs`로 직접 누른다.

## Gotchas

- `save-failure`는 `main`(`1b410c06`)에서 실패한다. 저장이 실패하면 폼이 처음 값으로 되돌아가 쓴 내용이 사라진다. 여정의 문제가 아니라 제품의 결함이다.
- 수정 화면은 조회가 끝난 뒤 값을 채운다. 제목이 채워지기 전에 입력하면 덮인다.
- 이미지는 브라우저에서 WebP로 바뀌어 올라간다. 여정은 캔버스로 만든 PNG를 쓴다.
- 저장하지 않은 내용이 있으면 앱 안 이동에는 확인 창이, 주소 이동에는 브라우저의 나가기 확인이 뜬다. 여정 뒤에 다른 화면으로 가기 전에 저장을 끝낸다.
