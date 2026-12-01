import { existsSync, readFileSync } from "node:fs";
import { basename, join } from "node:path";

const REQUIRED_SECTIONS = [
  "개요",
  "재사용할 컴포넌트",
  "구성",
  "Props",
  "Variant와 size",
  "상태",
  "스타일 토큰",
  "반응형",
  "다크 모드",
  "상호작용과 접근성",
  "문구",
  "Storybook story",
  "범위 밖",
  "미정 사항",
];

const TEMPLATE_PLACEHOLDERS = ["ComponentName", "https://claude.ai/..."];
const NOTHING = "해당 없음";

const read = (path) => readFileSync(path, "utf8");

const tokenSources = {
  color: read("src/styles/tokens/colors/_semantic.scss"),
  typography: read("src/styles/tokens/typography/_semantic.scss"),
  spacing: read("src/styles/tokens/spacing/_index.scss"),
  radius: read("src/styles/tokens/radius/_index.scss"),
  shadow: read("src/styles/shadow/_index.scss"),
};

const TOKEN_RULES = [
  {
    pattern: /`((?:bg|surface|text|icon|border|status|graphic)\/[a-z0-9-]+)`/g,
    exists: (name) => tokenSources.color.includes(`$${name.replace("/", "-")}:`),
  },
  {
    pattern: /`((?:Title|Subtitle|Body|Caption|Label) \d(?: R| SB)?)`/g,
    exists: (name) =>
      tokenSources.typography.includes(`@mixin ${name.toLowerCase().replaceAll(" ", "-")} `),
  },
  {
    pattern: /`(spacing \d+)`/g,
    exists: (name) => tokenSources.spacing.includes(`$${name.replace(" ", "-")}:`),
  },
  {
    pattern: /`(radius [a-z]+)`/g,
    exists: (name) => tokenSources.radius.includes(`$${name.replace(" ", "-")}:`),
  },
  {
    pattern: /`(shadow level\d)`/g,
    exists: (name) => tokenSources.shadow.includes(`$${name.replace(" ", "-")}:`),
  },
];

function parseFrontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n/);
  if (!match) return null;
  return Object.fromEntries(
    match[1]
      .split("\n")
      .map((line) => line.match(/^([a-z]+):\s*(.*)$/))
      .filter(Boolean)
      .map(([, key, value]) => [key, value.trim()]),
  );
}

function parseSections(text) {
  const sections = new Map();
  let current = null;
  for (const line of text.split("\n")) {
    const heading = line.match(/^## (.+)$/);
    if (heading) {
      current = heading[1].trim();
      sections.set(current, []);
    } else if (current) {
      sections.get(current).push(line);
    }
  }
  return sections;
}

function checkSpec(file) {
  const errors = [];
  const questions = [];
  const text = read(file);

  const frontmatter = parseFrontmatter(text);
  if (!frontmatter) {
    errors.push("머리말(`---`로 감싼 부분)이 없습니다.");
    return { file, errors, questions };
  }

  const { component = "", category = "", status = "" } = frontmatter;
  if (!/^[A-Z][A-Za-z0-9]*$/.test(component)) {
    errors.push(`\`component\`는 PascalCase여야 합니다. 지금 값은 \`${component}\`입니다.`);
  }
  if (basename(file, ".md") !== component) {
    errors.push(`파일 이름은 \`${component}.md\`여야 합니다.`);
  }
  if (!/^[A-Z][A-Za-z0-9]*$/.test(category)) {
    errors.push(
      `\`category\`는 PascalCase 폴더 이름이어야 합니다. 지금 값은 \`${category}\`입니다.`,
    );
  }
  const componentDir =
    category === component
      ? join("src/components/common", component)
      : join("src/components/common", category, component);
  if (status === "new" && existsSync(componentDir)) {
    errors.push(
      `\`status: new\`인데 \`${componentDir}\` 폴더가 이미 있습니다. 기존 컴포넌트를 바꾸려면 \`status: update\`를 쓰세요.`,
    );
  } else if (status === "update" && !existsSync(componentDir)) {
    errors.push(`\`status: update\`인데 \`${componentDir}\` 폴더가 없습니다.`);
  } else if (status !== "new" && status !== "update") {
    errors.push(`\`status\`는 \`new\` 또는 \`update\`여야 합니다. 지금 값은 \`${status}\`입니다.`);
  }

  for (const placeholder of TEMPLATE_PLACEHOLDERS) {
    if (text.includes(placeholder)) {
      errors.push(`템플릿 값 \`${placeholder}\`이 그대로 남아 있습니다.`);
    }
  }

  const sections = parseSections(text);
  for (const name of REQUIRED_SECTIONS) {
    const body = sections.get(name);
    if (!body) {
      errors.push(`\`## ${name}\` 섹션이 없습니다.`);
    } else if (body.join("").trim() === "") {
      errors.push(
        `\`## ${name}\` 섹션이 비어 있습니다. 해당 사항이 없으면 "${NOTHING}"이라고 쓰세요.`,
      );
    }
  }

  const unknownTokens = new Set(
    TOKEN_RULES.flatMap(({ pattern, exists }) =>
      [...text.matchAll(pattern)].map(([, name]) => name).filter((name) => !exists(name)),
    ),
  );
  for (const name of unknownTokens) {
    errors.push(`\`${name}\` 토큰이 \`src/styles\`에 없습니다.`);
  }

  const openItems = (sections.get("미정 사항") ?? [])
    .map((line) => line.match(/^- (.+)$/)?.[1].trim())
    .filter((item) => item && item !== NOTHING);
  questions.push(...openItems);

  return { file, errors, questions };
}

function formatReport(results) {
  const lines = [];
  for (const { file, errors, questions } of results) {
    if (errors.length === 0 && questions.length === 0) {
      lines.push(`- \`${file}\`: 통과`);
      continue;
    }
    lines.push(`### \`${file}\``, "");
    if (errors.length > 0) {
      lines.push("고쳐야 할 것:", "", ...errors.map((e) => `- ${e}`), "");
    }
    if (questions.length > 0) {
      lines.push(
        "미정 사항이 남아 있어 구현하지 않습니다. 아래 항목을 정한 뒤 spec을 다시 올려 주세요.",
        "",
      );
      lines.push(...questions.map((q) => `- ${q}`), "");
    }
  }
  return lines.join("\n");
}

const files = process.argv.slice(2);
if (files.length === 0) {
  console.error("사용법: node scripts/check-design-spec.mjs <spec.md>...");
  process.exit(2);
}

const results = files.map(checkSpec);
console.log(formatReport(results));
const blocked = results.some((r) => r.errors.length > 0 || r.questions.length > 0);
process.exit(blocked ? 1 : 0);
