import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const DOCS = join(ROOT, ".design-sync/docs");
const ARTIFACT = join(ROOT, "ds-bundle/.artifact/project");
const fromSync = createRequire(join(ROOT, ".ds-sync/package.json"));
const esbuild = fromSync("esbuild");
const { chromium } = fromSync("playwright");

const iconNames = new Set(
  [...readFileSync(join(ROOT, "src/components/common/Icon/Icon.types.ts"), "utf8").split("export type IconSize")[0].matchAll(/"([a-z0-9-]+)"/g)].map(([, n]) => n),
);

const GENERATED_DOCS = join(ROOT, ".design-sync/gds/component-docs");
const ALWAYS_ALLOWED = new Set(["key", "children", "ref"]);

function componentProps() {
  const dts = readFileSync(join(ARTIFACT, "components/index.d.ts"), "utf8");
  const props = new Map();
  for (const [, name, body] of dts.matchAll(/export interface (\w+)Props \{\n([\s\S]*?)\n\}/g)) {
    const names = [...body.matchAll(/^\s{2}(?:"([^"]+)"|(\w+))\??:/gm)].map(([, quoted, plain]) => quoted ?? plain);
    let inherits = false;
    try {
      inherits = readFileSync(join(GENERATED_DOCS, `${name}.md`), "utf8").includes("## 기본 HTML 속성");
    } catch {}
    props.set(name, { names: new Set(names), inherits });
  }
  return props;
}

const PROPS = componentProps();

function jsxAttributes(code, tag) {
  const found = [];
  for (const match of code.matchAll(new RegExp(`<${tag}(?=[\\s/>])`, "g"))) {
    let i = match.index + match[0].length;
    let depth = 0;
    let quote = null;
    let attrs = "";
    for (; i < code.length; i++) {
      const ch = code[i];
      if (quote) {
        if (ch === quote) quote = null;
        continue;
      }
      if (depth === 0 && (ch === '"' || ch === "'")) {
        quote = ch;
        attrs += " ";
        continue;
      }
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      else if (depth === 0 && ch === ">") break;
      if (depth === 0 && ch !== "}") attrs += ch;
    }
    found.push(...[...attrs.matchAll(/(?:^|\s)([A-Za-z][\w-]*)(?==|\s|\/|$)/g)].map(([, a]) => a));
  }
  return found;
}

function propProblems(code) {
  const problems = [];
  for (const [name, { names, inherits }] of PROPS) {
    if (inherits) continue;
    for (const attr of jsxAttributes(code, name)) {
      if (!names.has(attr) && !ALWAYS_ALLOWED.has(attr)) problems.push(`<${name}> has no prop "${attr}"`);
    }
  }
  return [...new Set(problems)];
}

function examples(markdown) {
  return [...markdown.matchAll(/```jsx\n([\s\S]*?)```/g)].map(([, code]) => code);
}

function staticProblems(code) {
  const problems = [];
  if (!/window\.GrimityDS/.test(code)) problems.push("does not take components from window.GrimityDS");
  for (const [, name] of code.matchAll(/<Icon\b[^>]*?\bname="([^"]+)"/g)) {
    if (!iconNames.has(name)) problems.push(`unknown icon name "${name}"`);
  }
  for (const [, name] of code.matchAll(/\biconName="([^"]+)"/g)) {
    if (!iconNames.has(name)) problems.push(`unknown iconName "${name}"`);
  }
  if (!/^function ([A-Z]\w*)/m.test(code) && !/^const ([A-Z]\w*) = \(/m.test(code)) problems.push("no top-level component to render");
  return [...problems, ...propProblems(code)];
}

function entryName(code) {
  const names = [...code.matchAll(/^(?:function|const) ([A-Z]\w*)\b(?! = window)/gm)].map(([, n]) => n);
  return names.at(-1);
}

const docs = readdirSync(DOCS).filter((f) => f.endsWith(".md")).sort();
const cases = [];
for (const file of docs) {
  examples(readFileSync(join(DOCS, file), "utf8")).forEach((code, index) => cases.push({ doc: file, index, code }));
}

const html = `<!doctype html><html><head><meta charset="utf-8">
<link rel="stylesheet" href="${pathToFileURL(join(ARTIFACT, "tokens.css"))}">
<link rel="stylesheet" href="${pathToFileURL(join(ARTIFACT, "components/bundle.css"))}">
<script src="${pathToFileURL(join(ROOT, "node_modules/react/umd/react.development.js"))}"></script>
<script src="${pathToFileURL(join(ROOT, "node_modules/react-dom/umd/react-dom.development.js"))}"></script>
<script src="${pathToFileURL(join(ARTIFACT, "components/bundle.js"))}"></script>
</head><body style="font-family: var(--font-family-primary)"></body></html>`;
const pagePath = join(ROOT, "ds-bundle/.check-docs.html");
writeFileSync(pagePath, html);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 900 } });
let errors = [];
page.on("pageerror", (e) => errors.push(e.message));
page.on("console", (m) => {
  if (m.type() === "error" || m.type() === "warning") errors.push(m.text());
});
await page.goto(pathToFileURL(pagePath).href);

const failures = [];
for (const c of cases) {
  const problems = staticProblems(c.code);
  const name = entryName(c.code);
  if (name) {
    try {
      const { code } = await esbuild.transform(`${c.code}\nwindow.__entry = ${name};`, {
        loader: "jsx",
        jsx: "transform",
        jsxFactory: "React.createElement",
        jsxFragment: "React.Fragment",
      });
      errors = [];
      const rendered = await page.evaluate(async (source) => {
        document.body.innerHTML = '<div id="root"></div>';
        window.__entry = undefined;
        new Function(source)();
        const missing = source.match(/const \{([^}]+)\} = window\.GrimityDS/);
        const absent = missing ? missing[1].split(",").map((s) => s.trim()).filter((n) => n && !(n in window.GrimityDS)) : [];
        const root = ReactDOM.createRoot(document.getElementById("root"));
        root.render(React.createElement(window.__entry));
        await new Promise((r) => setTimeout(r, 150));
        const result = { absent, html: document.getElementById("root").innerHTML.length };
        root.unmount();
        return result;
      }, code);
      for (const n of rendered.absent) problems.push(`${n} is not in window.GrimityDS`);
      if (rendered.html === 0) problems.push("rendered nothing");
      problems.push(...errors.map((e) => `runtime: ${e.split("\n")[0].slice(0, 200)}`));
    } catch (e) {
      problems.push(`failed: ${String(e.message ?? e).split("\n")[0].slice(0, 200)}`);
    }
  }
  if (problems.length) failures.push({ ...c, problems });
}
await browser.close();

for (const f of failures) {
  console.log(`✗ ${f.doc} example ${f.index + 1}`);
  for (const p of f.problems) console.log(`    ${p}`);
}
const withoutExamples = docs.filter((d) => !cases.some((c) => c.doc === d));
for (const d of withoutExamples) console.log(`✗ ${d} has no jsx example`);
console.log(`${cases.length - failures.length}/${cases.length} examples render cleanly in ${docs.length} docs`);
process.exit(failures.length || withoutExamples.length ? 1 : 0);
