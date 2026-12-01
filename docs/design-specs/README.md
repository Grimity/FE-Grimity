# 디자인 spec 작성 방법

이 폴더의 md 파일은 디자인 시스템 컴포넌트를 구현하는 입력이다. 개발자나 Claude Code는 spec 파일만 읽고 `src/components/common` 아래에 컴포넌트와 story를 만든다. 머지 후 `/design-sync`를 실행하면 Claude Design에 반영된다.

## spec을 만들고 넘기기

1. Claude Design에서 컴포넌트 초안을 만든다.
2. 초안을 만든 대화에서 Claude에게 spec을 쓰게 한다. 방법은 [Claude로 spec 쓰기](#claude로-spec-쓰기)에 있다. 직접 쓰려면 [`_template.md`](_template.md)를 복사해서 아래 작성 기준에 따라 채운다.
3. 결과를 `<ComponentName>.md` 파일로 저장한다.
4. spec 파일 하나만 담은 PR을 연다. git을 쓰지 않으면 GitHub 웹에서 연다.
    1. 저장소의 `docs/design-specs/` 폴더에서 **Add file**을 누르고 **Create new file**을 고른다.
    2. 파일 이름에 `<ComponentName>.md`를 쓰고 내용을 붙여 넣는다.
    3. **Commit changes**에서 **Create a new branch for this commit and start a pull request**를 고른다.
5. **Design spec implement** workflow가 spec을 검사한다. 형식이 틀렸거나 미정 사항이 남아 있으면 PR에 코멘트를 남기고 구현하지 않는다. spec을 고쳐 다시 push하면 검사를 다시 한다.
6. 검사를 통과하면 workflow가 컴포넌트와 story를 구현해서 같은 PR에 커밋한다. 개발자가 리뷰하고 머지한다.

push하기 전에 직접 검사하려면 저장소 루트에서 `node scripts/check-design-spec.mjs docs/design-specs/<ComponentName>.md`를 실행한다.

채운 예시는 [`examples/SolidButton.md`](examples/SolidButton.md)에 있다.

## Claude로 spec 쓰기

### 처음 한 번 준비하기

1. Claude에서 Project를 하나 만든다.
2. Project 지식에 이 폴더의 `README.md`, `_template.md`, `tokens.md`, `examples/SolidButton.md`를 올린다.
3. 컴포넌트 초안은 이 Project 안의 대화에서 만든다.

이 폴더의 파일이 바뀌면 Project 지식의 파일도 새로 올린다.

### spec을 쓰게 하는 프롬프트

초안이 끝나면 같은 대화에 아래 프롬프트를 붙여 넣는다.

```text
이 대화에서 만든 디자인으로 Grimity 디자인 시스템 컴포넌트 spec을 써 줘.

- Project 지식의 _template.md 형식을 그대로 따르고, README.md의 작성 기준을 지켜.
- 채운 예시는 examples/SolidButton.md를 참고해.
- 모든 섹션을 채워. 해당 사항이 없는 섹션에는 "해당 없음"이라고 써.
- 색, 글자, 간격, 모서리, 그림자는 tokens.md에 있는 이름으로만 써. 맞는 토큰이 없는 값은 실제 값을 쓰고 "토큰 없음"이라고 표시해.
- 디자인에서 정하지 않은 것은 추측해서 채우지 말고 "미정 사항"에 써.
- 결과는 <ComponentName>.md 파일 하나의 md 원문으로만 줘.
```

### 검사 코멘트를 받았을 때

PR에 **디자인 spec 검사** 코멘트가 달리면, 같은 대화에 아래 프롬프트와 코멘트 내용을 붙여 넣는다. 고친 결과로 PR의 파일을 바꾼다.

```text
PR에 아래 검사 결과가 달렸어. spec을 고쳐서 md 원문 전체를 다시 줘.
미정 사항으로 남은 항목은 내가 정한 내용을 반영해 줘.

(검사 코멘트 붙여 넣기)
(미정 사항을 정한 내용)
```

## 작성 기준

### 머리말

- `component`에는 PascalCase 이름을 쓴다. 이 이름이 폴더 이름과 파일 이름이 된다.
- `category`에는 `src/components/common` 아래 폴더 이름을 쓴다. 맞는 폴더가 없으면 새 이름을 쓴다.
- `category`와 `component`가 같으면 컴포넌트는 `src/components/common/<component>/`에 들어간다. `Chip`이 이 경우다. 다르면 `src/components/common/<category>/<component>/`에 들어간다.
- `status`에는 새 컴포넌트면 `new`, 기존 컴포넌트를 바꾸면 `update`를 쓴다.
- `design`에는 Claude Design 링크를 쓴다. `figma`는 Figma 프레임이 있을 때만 쓴다.

### 섹션

- 해당 사항이 없는 섹션도 지우지 않는다. 내용에 "해당 없음"을 쓴다.
- 추측으로 채우지 않는다. 정하지 못한 내용은 **미정 사항**에 쓴다. 구현하는 쪽은 미정 사항을 임의로 정하지 않고 질문한다.
- **재사용할 컴포넌트**에는 구현 코드가 직접 가져다 쓰는 컴포넌트만 쓴다. 아이콘처럼 쓰는 쪽이 만들어 넘기는 요소는 **Props**에 쓴다.
- **구성**의 모든 부위에 크기와 색을 쓴다. 아이콘과 스피너도 부위다. 쓰는 쪽이 정하는 값은 "쓰는 쪽이 정함"이라고 쓴다.
- 글 옆에 놓이는 아이콘은 세로 정렬 기준을 쓴다. 예를 들어 "첫 줄의 가운데에 맞춤"이나 "컨테이너 높이의 가운데에 맞춤"으로 쓴다.
- **상태**의 각 행에는 색과 커서를 쓰고, 클릭과 키보드 입력을 받는지, 포커스를 받는지 쓴다.
- **상태 조합**에는 두 상태가 함께 켜질 때의 모양을 쓴다. 상태와 선택 부위가 함께 있을 때도 쓴다. 예를 들어 loading 중에 아이콘이 있으면 스피너와 아이콘이 어떻게 놓이는지 쓴다.
- **스크린 리더**에는 상태가 바뀔 때 무엇을 읽는지도 쓴다.
- **움직임**에는 상태가 바뀔 때의 전환 시간과 반복 애니메이션을 쓴다. 없으면 "없음"이라고 쓴다.
- **넘칠 때**에는 줄바꿈, 몇 줄 뒤 말줄임, 넘침 중 하나를 쓴다.
- **Props**에는 화면에 보여 줄 값과 사용자 동작만 쓴다. 디자인 시스템 컴포넌트는 서버 데이터, 로그인 상태, 전역 알림을 직접 가져오지 않는다. 필요한 값은 prop으로 받고, 동작은 `on`으로 시작하는 콜백으로 알린다.
- **Storybook story**의 각 행은 Claude Design의 미리보기 카드 하나가 된다. 디자이너가 확인하고 싶은 상태를 모두 쓰고, 미리보기에 넣을 문구와 아이콘을 **예시 값**에 쓴다. 아이콘은 `Icon`의 이름과 크기로 쓴다.

### 다크 모드

색을 semantic 토큰으로 쓰면 다크 모드 값은 토큰이 바꾼다. 예를 들어 `surface/inverse`는 라이트 모드에서 짙은 회색, 다크 모드에서 흰색이다. **다크 모드** 섹션에는 토큰이 바꾸는 값과 다르게 보여야 하는 부분만 쓴다. 그런 부분이 없으면 "토큰 그대로"라고 쓴다.

### 토큰 이름

값은 토큰 이름으로 쓴다. 쓸 수 있는 토큰 전체와 라이트, 다크 값은 [`tokens.md`](tokens.md)에 있다.

| 종류 | spec에 쓰는 형식 | 코드에서 쓰는 이름 |
|---|---|---|
| 색 | `text/gray-normal` | `colors.$text-gray-normal` |
| 글자 | `Label 3`, `Body 1 R` | `typo.label-3`, `typo.body-1-r` |
| 간격 | `spacing 16` | `spacing.$spacing-16` |
| 모서리 | `radius sm` | `radius.$radius-sm` |
| 그림자 | `shadow level1` | `$shadow-level1` |

맞는 토큰이 없으면 실제 값을 쓰고 "토큰 없음"이라고 표시한다.

개발자가 `src/styles`의 토큰을 바꾸면 `node scripts/generate-design-tokens-doc.mjs`로 `tokens.md`를 다시 만든다. 다시 만들지 않으면 **Build** workflow가 실패한다.

### 브레이크포인트

**반응형** 섹션에는 아래 이름을 쓴다.

| 이름 | 폭 |
|---|---|
| `xs` | 767px 이하 |
| `sm` | 768px 이상 991px 이하 |
| `md` | 992px 이상 1199px 이하 |
| `lg` | 1200px 이상 1599px 이하 |
| `xl` | 1600px 이상 |
