---
name: verify-grimity-web
description: 그리미티 웹(FE-Grimity)을 로컬에서 띄우고 실제 Chrome으로 조작해 화면과 저장 동작을 확인한다. 그림 상세, 그림 올리기·수정, 팔로잉, 공유를 바꾼 뒤 확인할 때, "검증해줘", "실제로 돌려봐", "화면으로 확인해줘", PR을 머지하기 전 동작 확인을 요청받았을 때 쓴다. 서버는 모의 API라서 개발·운영 API에 쓰지 않는다.
---

# 그리미티 웹 검증

`scripts/verify.mjs`가 모의 API와 Next 개발 서버를 띄우고, 설치된 Chrome을 PC(1280px)와 모바일(390px) 너비로 조작하고, 증거를 남기고, 띄운 것을 정리한다. 무엇을 어떻게 확인하는지는 [`features/README.md`](features/README.md)에 있다.

명령은 저장소 루트에서 실행한다.

```bash
V=.claude/skills/verify-grimity-web/scripts/verify.mjs
```

## Launch

준비물은 `node_modules`(없으면 `pnpm install --frozen-lockfile`)와 Google Chrome이다. `.env.local`은 없어도 된다. 필요한 `NEXT_PUBLIC_*`는 스크립트가 넘기며, 파일에 있는 값보다 먼저 쓰인다.

```bash
node $V up
```

`준비됨: http://localhost:<포트>`가 나오면 쓸 수 있다. 이때 모의 API가 이번 실행의 번호로 답했고, 여정이 여는 화면이 모두 200으로 열렸다. 시작에 실패하거나 중간에 멈추면 띄운 것을 스스로 정리하고 로그를 증거 폴더에 남긴다. 처음 실행하면 `playwright-core`를 `~/.cache/verify-grimity-web/tools`에 설치한다. 저장소의 의존성은 바꾸지 않는다.

- 웹 포트는 3001, 3000 가운데 빈 것을 쓴다. 로그인 쿠키를 보내는 주소가 `src/constants/baseurl.tsx`에서 이 둘로 정해져 있다. 둘 다 쓰이고 있으면 멈춘다. 남의 서버를 끄지 않는다.
- 체크아웃 하나에 하나만 띄운다. `.next`를 함께 쓰면 서로 깨뜨리므로, 같은 폴더에서 다른 서버가 돌고 있으면 `up`이 멈춘다. 두 코드를 비교하려면 worktree를 나눈다.
- 다른 체크아웃을 검증하려면 모든 명령 앞에 `VERIFY_CHECKOUT=<경로>`를 붙인다. 이 스킬이 없는 브랜치도 이렇게 검증한다.

## Doctor

```bash
node $V doctor
```

읽기만 한다. 포트의 주인이 이번 실행인지, 모의 API가 이번 실행으로 답하는지, 띄운 뒤 커밋이 바뀌지 않았는지, 상세 화면이 열리는지, 웹이 모의 API를 부르는지 본다. 포트의 주인이 다르면 그 포트로 요청을 보내지 않고 끝낸다. 하나라도 `이상`이면 종료 코드가 1이고, 그 상태에서 나온 결과는 믿지 않는다. `down` 뒤에 다시 띄운다.

## Drive

```bash
node $V drive feed-detail
node $V drive feed-detail --mobile
node $V drive share --only profile
node $V drive all
```

기능 이름은 `feed-detail`, `feed-write-edit`, `following`, `share`다. `--only`에는 기능 파일의 `Sub-features`에 적힌 이름을 쓴다. 실패가 하나라도 있으면 종료 코드가 1이다. `drive`를 부를 때마다 상태가 새로 나뉘므로 함께 돌려도 된다.

바꾼 화면이 목록에 없으면 도우미로 짧은 스크립트를 써서 조작한다.

```js
import { openBrowser } from "<스킬 경로>/scripts/browser.mjs";
import { FEED_IDS } from "<스킬 경로>/scripts/fixtures.mjs";

const { page, open, state, requests, check, shot, close } = await openBrowser({
  name: "my-change",
  isMobile: true,
});
await state({ reset: true, user: "viewer" });
await open(`/feeds/${FEED_IDS.plain}`);
await shot("detail");
check("제목이 보인다", await page.getByText("검증용 기본 그림").first().isVisible());
await close();
```

`state`가 받는 값은 다음과 같다. 돌려주는 값에 저장된 그림(`feeds`), 올라온 이미지(`uploads`), 받은 요청(`requests`)이 있다. 없는 사용자나 그림을 넘기면 오류가 난다.

| 값 | 뜻 |
| --- | --- |
| `reset: true` | 처음 상태로 되돌린다. 여정마다 맨 먼저 부른다 |
| `user` | `"author"`, `"viewer"`(author를 팔로우), `"newcomer"`(팔로우 없음), `null`(로그아웃) |
| `users`, `feeds` | 사용자 이름이나 id, 그림 id별로 일부 값만 덮는다. 예: `feeds: { [id]: { title: "새 제목" } }` |
| `faults` | 서버 오류와 지연. `{ method, path, status, delayMs, times, applies }`에서 `path`는 정규식이고, `applies: true`면 저장은 되고 응답만 실패한다 |
| `verification` | 본인 인증 등록 결과. `"adult"`, `"minor"`, 또는 서버 오류 코드 |

## Evidence

증거는 `~/.cache/verify-grimity-web/evidence/<시작 시각>-<커밋>/<기능>-<pc|mobile>/<시각>-<임의 값>/`에 쌓인다. 다시 돌려도 앞의 증거를 덮지 않는다. 단계마다 화면(`.jpg`)과 접근성 트리(`.aria.txt`)가 있고, `result.json`에 커밋, 커밋하지 않은 파일, 확인 결과, 페이지 오류, 막은 외부 호스트, 여정 전체에서 API가 받은 요청이 있다. `down`을 하면 서버 로그도 `<시작 시각>-<커밋>` 폴더로 옮긴다. 중간에 API가 끊겨도 그때까지의 결과를 남기고 실패로 센다.

- 사용자가 누르는 버튼과 링크로 조작한다. `state`는 시작 상태를 만들 때만 쓰고, 확인하려는 결과를 만드는 데 쓰지 않는다.
- 저장을 확인할 때는 화면과 함께 모의 API가 받은 요청이나 저장된 값을 본다.
- 통과 수만 보지 않고 화면 사진을 열어 본다.
- 고친 결함은 고치기 전 코드에서 같은 여정이 실패하는 것도 확인한다.
- 항목마다 "확인됨", "확인 안 됨", "판단 못 함" 가운데 하나로 보고한다.

### 이 스킬로 확인되지 않는 것

모의 API는 배포된 서버의 응답 모양과 규칙을 옮겨 적은 것이다. 서버가 바뀌면 `scripts/mock-api.mjs`도 바꿔야 한다. 앨범은 없는 것으로 둔다. 다음은 통과해도 검증된 것이 아니다.

- 실제 서버의 권한, 입력 검사, DB 저장, 이미지 저장소와 이미지 변환
- 실시간 알림과 채팅. 모의 API는 웹소켓을 받지 않는다
- 구글·카카오·애플 로그인, 본인 인증 창, 카카오톡으로 받은 메시지의 모양, 광고와 통계
- iOS Safari, 삼성 인터넷, 실제 휴대폰, 운영 빌드. 운영 빌드는 `pnpm build`로 따로 확인한다

모의 서버를 쓰는 이유는 두 가지다. 개발 API에 저장하면 다른 사람이 보는 데이터가 바뀐다. 서버 저장소를 로컬 DB로 띄우는 방법은 그 저장소의 준비 상태에 기대므로 이 스킬만으로 되풀이할 수 없다.

## Cleanup

```bash
node $V down
```

이번 실행이 띄운 프로세스 그룹만, 시작 시각까지 맞는지 보고 끈다. 증거는 남긴다. Next가 만든 `.next`와 `next-env.d.ts`도 지우지 않는다. 둘 다 git에 올라가지 않으며, 다른 작업이 만든 것과 가려낼 수 없다. 실패한 뒤에도 반드시 실행한다. 이름으로 프로세스를 찾아 끄지 않는다.

## Helpers

| 파일 | 쓰는 법 |
| --- | --- |
| `scripts/verify.mjs` | `node scripts/verify.mjs up`, `doctor`, `drive <기능\|all> [--mobile] [--only <이름>]`, `down` |
| `scripts/journeys.mjs` | 기능별 여정. `drive`가 읽는다. 기능 파일과 함께 고친다 |
| `scripts/browser.mjs` | `openBrowser`. 위 예시처럼 가져다 쓴다. 이번 실행의 웹과 모의 API가 아닌 곳으로 가는 요청을 막는다. 브라우저가 그 두 주소와 포트만 찾게 해서 리다이렉트도 밖으로 나가지 못한다. 카카오톡 공유와 새 창 열기는 기록만 한다 |
| `scripts/mock-api.mjs` | 모의 API. `up`이 띄운다. 없는 경로는 501로 답한다 |
| `scripts/fixtures.mjs` | 처음 상태의 사용자, 그림, 글 |
| `scripts/run-state.mjs` | 실행 기록, 프로세스와 포트의 주인 확인. 다른 스크립트가 읽는다 |

환경 변수는 `VERIFY_CHECKOUT`(검증할 체크아웃), `VERIFY_BROWSER_CHANNEL`(기본 `chrome`)을 받는다.
