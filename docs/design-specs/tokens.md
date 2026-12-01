# 디자인 토큰 목록

spec에 쓸 수 있는 토큰 전체 목록이다. `node scripts/generate-design-tokens-doc.mjs`가 `src/styles`의 SCSS에서 만든다. 이 파일을 직접 고치지 않는다.

## 색

다크 모드 값은 `[data-theme="dark"]`에서 바뀌는 값이다. 라이트와 다크가 같으면 다크 모드에서도 같은 색이다.

### 배경

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `bg/primary` | `#ffffff` | `#1a1b1e` |
| `bg/secondary` | `#f8f8f9` | `#35373c` |
| `bg/tertiary` | `#d7d9e0` | `#70737e` |
| `bg/black` | `#000000` | `#000000` |
| `bg/overlay-black` | `rgba(0, 0, 0, 0.4)` | `rgba(0, 0, 0, 0.8)` |

### 면

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `surface/base` | `#ffffff` | `#1a1b1e` |
| `surface/white` | `#ffffff` | `#ffffff` |
| `surface/black` | `#000000` | `#000000` |
| `surface/inverse` | `#1a1b1e` | `#ffffff` |
| `surface/gray-bold` | `#51545c` | `#edeef0` |
| `surface/gray-normal` | `#9397a5` | `#c2c6d0` |
| `surface/gray-subtle` | `#c2c6d0` | `#9397a5` |
| `surface/gray-subtler` | `#edeef0` | `#51545c` |
| `surface/gray-subtlest` | `#f8f8f9` | `#35373c` |
| `surface/primary-normal` | `#00c950` | `#00a63e` |
| `surface/primary-subtler` | `#b9f8cf` | `#008236` |
| `surface/primary-subtlest` | `#f0fdf4` | `#004517` |

### 글자

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `text/white` | `#ffffff` | `#ffffff` |
| `text/black` | `#000000` | `#000000` |
| `text/inverse` | `#ffffff` | `#35373c` |
| `text/gray-bold` | `#35373c` | `#edeef0` |
| `text/gray-normal` | `#70737e` | `#c2c6d0` |
| `text/gray-subtle` | `#a4a9b7` | `#9397a5` |
| `text/gray-subtler` | `#d7d9e0` | `#51545c` |
| `text/primary-normal` | `#00c950` | `#05df72` |
| `text/primary-subtle` | `#b9f8cf` | `#004517` |

### 아이콘

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `icon/base` | `#000000` | `#ffffff` |
| `icon/white` | `#ffffff` | `#ffffff` |
| `icon/inverse` | `#ffffff` | `#000000` |
| `icon/gray-bold` | `#35373c` | `#edeef0` |
| `icon/gray-normal` | `#70737e` | `#c2c6d0` |
| `icon/gray-subtle` | `#a4a9b7` | `#9397a5` |
| `icon/gray-subtler` | `#d7d9e0` | `#51545c` |
| `icon/gray-subtlest` | `#edeef0` | `#35373c` |
| `icon/primary-normal` | `#00c950` | `#05df72` |
| `icon/primary-subtle` | `#b9f8cf` | `#004517` |

### 테두리

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `border/inverse` | `#ffffff` | `#35373c` |
| `border/gray-bold` | `#35373c` | `#70737e` |
| `border/gray-normal` | `#c2c6d0` | `#70737e` |
| `border/gray-subtle` | `#d7d9e0` | `#51545c` |
| `border/gray-subtler` | `#edeef0` | `#35373c` |
| `border/primary-normal` | `#00c950` | `#00a63e` |
| `border/primary-subtle` | `#b9f8cf` | `#008236` |
| `border/primary-subtler` | `#f0fdf4` | `#004517` |

### 상태

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `status/positive` | `#00c950` | `#05df72` |
| `status/info` | `#3385ff` | `#69a5ff` |
| `status/negative` | `#ff4242` | `#ff6363` |
| `status/cautionary` | `#ffa938` | `#ffc06e` |
| `status/notification` | `#ff6363` | `#ff8c8c` |

### 그래픽

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `graphic/white` | `#ffffff` | `#1a1b1e` |
| `graphic/primary` | `#00c950` | `#05df72` |
| `graphic/bold` | `#35373c` | `#f8f8f9` |
| `graphic/normal` | `#51545c` | `#d7d9e0` |
| `graphic/subtle` | `#9397a5` | `#a4a9b7` |
| `graphic/subtler` | `#c2c6d0` | `#70737e` |

## 글자

| spec 표기 | 크기 | 굵기 | 줄 높이 | 자간 |
|---|---|---|---|---|
| `Title 1` | 28px | 700 | 120% (33.6px) | 0 |
| `Title 2` | 24px | 700 | 120% (28.8px) | 0 |
| `Title 3` | 20px | 700 | 120% (24px) | 0 |
| `Subtitle 1` | 18px | 700 | 140% (25.2px) | 0 |
| `Subtitle 2` | 16px | 700 | 140% (22.4px) | 0.002em |
| `Subtitle 3` | 14px | 700 | 140% (19.6px) | 0.002em |
| `Body 1 R` | 16px | 400 | 160% (25.6px) | 0.002em |
| `Body 1 SB` | 16px | 600 | 160% (25.6px) | 0.002em |
| `Body 2 R` | 14px | 400 | 160% (22.4px) | 0.002em |
| `Body 2 SB` | 14px | 600 | 160% (22.4px) | 0.002em |
| `Caption 1` | 12px | 400 | 140% (16.8px) | 0.008em |
| `Label 1` | 16px | 600 | 140% (22.4px) | 0.002em |
| `Label 2` | 16px | 500 | 140% (22.4px) | 0.002em |
| `Label 3` | 14px | 600 | 140% (19.6px) | 0.002em |
| `Label 4` | 14px | 500 | 140% (19.6px) | 0.002em |
| `Label 5` | 12px | 600 | 140% (16.8px) | 0.008em |
| `Label 6` | 12px | 500 | 140% (16.8px) | 0.008em |

## 간격

| spec 표기 | 값 |
|---|---|
| `spacing 2` | 2px |
| `spacing 4` | 4px |
| `spacing 6` | 6px |
| `spacing 8` | 8px |
| `spacing 10` | 10px |
| `spacing 12` | 12px |
| `spacing 16` | 16px |
| `spacing 20` | 20px |
| `spacing 24` | 24px |
| `spacing 28` | 28px |
| `spacing 32` | 32px |
| `spacing 36` | 36px |
| `spacing 40` | 40px |
| `spacing 48` | 48px |
| `spacing 56` | 56px |
| `spacing 64` | 64px |
| `spacing 72` | 72px |

## 모서리

| spec 표기 | 값 |
|---|---|
| `radius xs` | 4px |
| `radius sm` | 8px |
| `radius md` | 12px |
| `radius lg` | 16px |
| `radius xl` | 20px |
| `radius xxl` | 24px |
| `radius full` | 100000px |

## 그림자

| spec 표기 | 라이트 | 다크 |
|---|---|---|
| `shadow level1` | `0px 2px 6px 0px rgba(0, 0, 0, 0.08)` | `none` |
| `shadow level2` | `0px 4px 10px 0px rgba(0, 0, 0, 0.1)` | `none` |
