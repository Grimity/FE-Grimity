import { readFileSync, writeFileSync } from "node:fs";
import * as sass from "sass";

const OUTPUT = "docs/design-specs/tokens.md";
const COLOR_GROUPS = [
  ["bg", "배경"],
  ["surface", "면"],
  ["text", "글자"],
  ["icon", "아이콘"],
  ["border", "테두리"],
  ["status", "상태"],
  ["graphic", "그래픽"],
];

function parseThemes(css) {
  const themes = { light: new Map(), dark: new Map() };
  for (const [, selector, body] of css.matchAll(/([^{}]+)\{([^}]*)\}/g)) {
    const theme = selector.trim() === ":root" ? themes.light : themes.dark;
    for (const [, name, value] of body.matchAll(/--([a-z0-9-]+):\s*([^;]+);/g)) {
      theme.set(name, value.trim());
    }
  }
  return themes;
}

function moduleValues(path) {
  const css = sass.compileString(
    `@use "sass:meta";
@use "${path}" as m;
@each $name, $value in meta.module-variables("m") {
  .v-#{$name} { value: $value; }
}`,
    { loadPaths: ["."] },
  ).css;
  return [...css.matchAll(/\.v-([a-z0-9-]+) \{\s*value: ([^;]+);/g)].map(([, name, value]) => [
    name,
    value,
  ]);
}

function typographyStyles() {
  const source = readFileSync("src/styles/tokens/typography/_semantic.scss", "utf8");
  const names = [...source.matchAll(/@mixin ([a-z0-9-]+)/g)].map(([, name]) => name);
  const css = sass.compileString(
    `@use "src/styles/tokens/typography/semantic" as typo;
${names.map((name) => `.t-${name} { @include typo.${name}; }`).join("\n")}`,
    { loadPaths: ["."] },
  ).css;
  return names.map((name) => {
    const body = css.match(new RegExp(`\\.t-${name} \\{([^}]*)\\}`))[1];
    const prop = (key) => body.match(new RegExp(`${key}:\\s*([^;]+);`))?.[1].trim() ?? "";
    return {
      name,
      size: prop("font-size"),
      weight: prop("font-weight"),
      lineHeight: prop("line-height"),
      letterSpacing: prop("letter-spacing"),
    };
  });
}

function typographyLabel(name) {
  return name
    .split("-")
    .map((part) =>
      /^\d+$/.test(part)
        ? part
        : part.length <= 2
          ? part.toUpperCase()
          : part[0].toUpperCase() + part.slice(1),
    )
    .join(" ");
}

function lineHeightLabel(lineHeight, size) {
  const ratio = lineHeight.endsWith("%") ? Number.parseFloat(lineHeight) / 100 : Number(lineHeight);
  const px = Number.parseFloat(size);
  if (Number.isNaN(ratio) || Number.isNaN(px)) return lineHeight;
  return `${lineHeight} (${Number((ratio * px).toFixed(1))}px)`;
}

function table(header, rows) {
  return [
    `| ${header.join(" | ")} |`,
    `|${header.map(() => "---").join("|")}|`,
    ...rows.map((row) => `| ${row.join(" | ")} |`),
  ].join("\n");
}

function render() {
  const semantic = readFileSync("src/styles/tokens/colors/_semantic.scss", "utf8");
  const usable = new Set([...semantic.matchAll(/^\$([a-z0-9-]+):/gm)].map(([, name]) => name));
  const colors = parseThemes(sass.compile("src/styles/tokens/colors/_root.scss").css);
  const shadows = parseThemes(sass.compile("src/styles/shadow/_index.scss").css);

  const colorSections = COLOR_GROUPS.map(([group, title]) => {
    const rows = [...colors.light]
      .filter(([name]) => usable.has(name) && name.startsWith(`${group}-`))
      .map(([name, light]) => [
        `\`${group}/${name.slice(group.length + 1)}\``,
        `\`${light}\``,
        `\`${colors.dark.get(name) ?? light}\``,
      ]);
    return `### ${title}\n\n${table(["spec 표기", "라이트", "다크"], rows)}`;
  });

  const typography = typographyStyles().map(({ name, size, weight, lineHeight, letterSpacing }) => [
    `\`${typographyLabel(name)}\``,
    size,
    weight,
    lineHeightLabel(lineHeight, size),
    letterSpacing,
  ]);

  const spacing = moduleValues("src/styles/tokens/spacing").map(([name, value]) => [
    `\`spacing ${name.replace("spacing-", "")}\``,
    value,
  ]);
  const radius = moduleValues("src/styles/tokens/radius").map(([name, value]) => [
    `\`radius ${name.replace("radius-", "")}\``,
    value,
  ]);
  const shadow = [...shadows.light].map(([name, light]) => [
    `\`shadow ${name.replace("shadow-", "")}\``,
    `\`${light}\``,
    `\`${shadows.dark.get(name) ?? light}\``,
  ]);

  return `# 디자인 토큰 목록

spec에 쓸 수 있는 토큰 전체 목록이다. \`node scripts/generate-design-tokens-doc.mjs\`가 \`src/styles\`의 SCSS에서 만든다. 이 파일을 직접 고치지 않는다.

## 색

다크 모드 값은 \`[data-theme="dark"]\`에서 바뀌는 값이다. 라이트와 다크가 같으면 다크 모드에서도 같은 색이다.

${colorSections.join("\n\n")}

## 글자

${table(["spec 표기", "크기", "굵기", "줄 높이", "자간"], typography)}

## 간격

${table(["spec 표기", "값"], spacing)}

## 모서리

${table(["spec 표기", "값"], radius)}

## 그림자

${table(["spec 표기", "라이트", "다크"], shadow)}
`;
}

const content = render();
if (process.argv.includes("--check")) {
  const current = readFileSync(OUTPUT, "utf8");
  if (current !== content) {
    console.error(
      `${OUTPUT}이 src/styles와 다릅니다. node scripts/generate-design-tokens-doc.mjs를 실행하세요.`,
    );
    process.exit(1);
  }
  console.log(`${OUTPUT}이 최신입니다.`);
} else {
  writeFileSync(OUTPUT, content);
  console.log(`${OUTPUT}을 만들었습니다.`);
}
