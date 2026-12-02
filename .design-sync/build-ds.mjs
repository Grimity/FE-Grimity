import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { basename, dirname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const COMMON = join(ROOT, "src/components/common");
const OUT = join(ROOT, ".design-sync/gds");
const PACKAGE_NAME = "@grimity/gds-web";

const fromRepo = createRequire(join(ROOT, "package.json"));
const fromSync = createRequire(join(ROOT, ".ds-sync/package.json"));
const sass = fromRepo("sass");
const esbuild = fromSync("esbuild");

const toPosix = (p) => p.split("\\").join("/");
const relImport = (fromDir, target) => {
  const rel = toPosix(relative(fromDir, target)).replace(/\.(tsx?|jsx?)$/, "");
  return rel.startsWith(".") ? rel : `./${rel}`;
};

function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const full = join(dir, name);
    return statSync(full).isDirectory() ? walk(full) : [full];
  });
}

const exportNameFor = (name) => (/^[A-Z][A-Z0-9]+$/.test(name) ? name[0] + name.slice(1).toLowerCase() : name);

function discoverComponents() {
  const byName = new Map();
  for (const file of walk(COMMON)) {
    if (!file.endsWith(".tsx") || file.endsWith(".stories.tsx")) continue;
    const match = readFileSync(file, "utf8").match(/export default (?:function |const )?([A-Z][A-Za-z0-9]*)/);
    if (!match) continue;
    const name = exportNameFor(match[1]);
    if (byName.has(name)) throw new Error(`duplicate component name ${name}: ${byName.get(name)} and ${file}`);
    byName.set(name, file);
  }
  return [...byName].sort(([a], [b]) => a.localeCompare(b));
}

const GLOBAL_STYLES = ["src/styles/tokens/colors/_root.scss", "src/styles/reset.scss", "src/styles/globals.scss"];

function writeEntry(components) {
  const srcDir = join(OUT, "src");
  mkdirSync(srcDir, { recursive: true });
  const lines = [
    ...GLOBAL_STYLES.map((p) => `import ${JSON.stringify(relImport(srcDir, join(ROOT, p)) + ".scss")};`),
    `import "gds:tokens";`,
    `import "gds:sprite";`,
    ...components.map(([name, file]) => `export { default as ${name} } from ${JSON.stringify(relImport(srcDir, file))};`),
  ];
  const entry = join(srcDir, "index.ts");
  writeFileSync(entry, lines.join("\n").replace(/\.scss\.scss/g, ".scss") + "\n");
  return entry;
}

const resolveAlias = (spec) => (spec.startsWith("@/") ? join(ROOT, "src", spec.slice(2)) : null);

function compileScss(file) {
  const result = sass.compile(file, {
    loadPaths: [ROOT],
    style: "expanded",
    importers: [
      {
        findFileUrl(url) {
          const target = resolveAlias(url);
          return target ? pathToFileURL(target) : null;
        },
      },
    ],
  });
  const fontDir = join(ROOT, "public/font");
  return result.css.replace(/url\((["']?)\/font\//g, (_, q) => `url(${q}${toPosix(relative(dirname(file), fontDir))}/`);
}

const NEXT_LINK = `import { createElement, forwardRef } from "react";
const Link = forwardRef(function Link({ href, children, prefetch, replace, scroll, shallow, passHref, legacyBehavior, locale, ...rest }, ref) {
  const url = typeof href === "string" ? href : (href && href.pathname) || "#";
  return createElement("a", { ref, href: url, ...rest }, children);
});
export default Link;
`;

const NEXT_ROUTER = `const noop = () => {};
const router = {
  pathname: "/", asPath: "/", route: "/", query: {}, basePath: "", isReady: true, isPreview: false, isFallback: false,
  push: () => Promise.resolve(true), replace: () => Promise.resolve(true), reload: noop, back: noop, forward: noop,
  prefetch: () => Promise.resolve(), beforePopState: noop,
  events: { on: noop, off: noop, emit: noop },
};
export function useRouter() { return router; }
export function withRouter(Component) { return Component; }
export default router;
`;

const SCSS_TOKEN_MODULES = [
  ["src/styles/tokens/spacing", (name) => name],
  ["src/styles/tokens/radius", (name) => name],
  ["src/styles/tokens/typography/atomic", (name) => name.replace(/^(font|line|letter)(family|weight|size|height|spacing)-/, "$1-$2-")],
];

function scssModuleVariables(path) {
  const css = sass.compileString(
    `@use "sass:meta";
@use "${path}" as m;
@each $name, $value in meta.module-variables("m") {
  .v-#{$name} { value: $value; }
}`,
    { loadPaths: [ROOT], style: "expanded" },
  ).css;
  return [...css.matchAll(/\.v-([a-z0-9-]+) \{\s*value: ([^;]+);/g)].map(([, name, value]) => [name, value.replace(/\s+/g, " ").trim()]);
}

function tokensModule() {
  const declarations = SCSS_TOKEN_MODULES.flatMap(([path, rename]) =>
    scssModuleVariables(path).map(([name, value]) => `  --${rename(name)}: ${value};`),
  );
  if (declarations.length === 0) throw new Error("no SCSS tokens found for gds:tokens");
  return `:root {\n${declarations.join("\n")}\n}\n${compileScss(join(ROOT, "src/styles/shadow/_index.scss"))}`;
}

function spriteModule() {
  const svg = readFileSync(join(ROOT, "public/sprites/icons.svg"), "utf8");
  return `const SPRITE = ${JSON.stringify(svg)};
function mount() {
  if (document.getElementById("gds-icon-sprite")) return;
  const holder = document.createElement("div");
  holder.id = "gds-icon-sprite";
  holder.setAttribute("aria-hidden", "true");
  holder.style.cssText = "position:absolute;width:0;height:0;overflow:hidden";
  holder.innerHTML = SPRITE;
  (document.body || document.documentElement).appendChild(holder);
}
if (typeof document !== "undefined") {
  if (document.body) mount();
  else document.addEventListener("DOMContentLoaded", mount);
}
`;
}

const gdsPlugin = {
  name: "gds",
  setup(build) {
    build.onResolve({ filter: /^@\// }, (args) => {
      const base = resolveAlias(args.path);
      for (const ext of ["", ".ts", ".tsx", ".js", ".jsx", "/index.ts", "/index.tsx"]) {
        if (existsSync(base + ext) && statSync(base + ext).isFile()) return { path: base + ext };
      }
      return undefined;
    });
    build.onResolve({ filter: /^next\/(link|router)$/ }, (args) => ({ path: args.path, namespace: "gds-next" }));
    build.onLoad({ filter: /^next\/link$/, namespace: "gds-next" }, () => ({ contents: NEXT_LINK, loader: "js", resolveDir: ROOT }));
    build.onLoad({ filter: /^next\/router$/, namespace: "gds-next" }, () => ({ contents: NEXT_ROUTER, loader: "js", resolveDir: ROOT }));
    build.onResolve({ filter: /^next\// }, (args) => ({ errors: [{ text: `next module ${args.path} has no design-sync shim` }] }));
    build.onResolve({ filter: /^gds:sprite$/ }, () => ({ path: "sprite", namespace: "gds-sprite" }));
    build.onLoad({ filter: /.*/, namespace: "gds-sprite" }, () => ({ contents: spriteModule(), loader: "js" }));
    build.onResolve({ filter: /^gds:tokens$/ }, () => ({ path: "tokens", namespace: "gds-tokens" }));
    build.onLoad({ filter: /.*/, namespace: "gds-tokens" }, () => ({ contents: tokensModule(), loader: "css", resolveDir: ROOT }));
    build.onLoad({ filter: /Icon[\\/]Icon\.tsx$/ }, (args) => ({
      contents: readFileSync(args.path, "utf8").replace(/const SPRITE_PATH = "\/sprites\/icons\.svg";/, 'const SPRITE_PATH = "";'),
      loader: "tsx",
    }));
    build.onLoad({ filter: /constants[\\/]imageUrl\.tsx$/ }, () => ({
      contents: [
        `import thumbnail from ${JSON.stringify(join(ROOT, "public/image/thumbnail.png"))};`,
        `import thumbnailDefault from ${JSON.stringify(join(ROOT, "public/image/thumbnail-default.png"))};`,
        `export const imageUrl = "";`,
        `export const DEFAULT_THUMBNAIL = thumbnailDefault;`,
        `export const THUMBNAIL_PATH = thumbnail;`,
      ].join("\n"),
      loader: "ts",
      resolveDir: ROOT,
    }));
    build.onLoad({ filter: /ResponsiveImage[\\/]ResponsiveImage\.tsx$/ }, (args) => {
      const source = readFileSync(args.path, "utf8");
      const pattern = "{isInView && (\n            <>\n              <source";
      if (!source.includes(pattern)) {
        return { errors: [{ text: "ResponsiveImage changed: update the data URL patch in .design-sync/build-ds.mjs" }] };
      }
      return {
        contents: source.replace(pattern, '{isInView && !String(imageSrc).startsWith("data:") && (\n            <>\n              <source'),
        loader: "tsx",
      };
    });
    build.onLoad({ filter: /\.scss$/ }, (args) => ({
      contents: compileScss(args.path),
      loader: args.path.endsWith(".module.scss") ? "local-css" : "css",
      resolveDir: dirname(args.path),
    }));
  },
};

async function bundle(entry) {
  await esbuild.build({
    entryPoints: { index: entry },
    outdir: join(OUT, "dist"),
    bundle: true,
    format: "esm",
    platform: "browser",
    target: "es2020",
    jsx: "automatic",
    define: {
      "process.env.NODE_ENV": '"production"',
      "process.env.NEXT_PUBLIC_IMAGE_URL": '""',
      "process.env.NEXT_PUBLIC_SERVICE_URL": '""',
    },
    packages: "external",
    loader: { ".woff2": "file", ".woff": "file", ".svg": "dataurl", ".png": "dataurl" },
    assetNames: "assets/[name]-[hash]",
    plugins: [gdsPlugin],
    logLevel: "warning",
  });
}

function emitTypes(components) {
  const typesDir = join(OUT, "types");
  const shim = join(OUT, "scss.d.ts");
  writeFileSync(
    shim,
    'declare module "*.module.scss" { const classes: Record<string, string>; export default classes; }\ndeclare module "*.scss";\n',
  );
  const tsconfig = join(OUT, "tsconfig.types.json");
  writeFileSync(
    tsconfig,
    JSON.stringify(
      {
        extends: toPosix(relative(OUT, join(ROOT, "tsconfig.json"))),
        compilerOptions: {
          noEmit: false,
          declaration: true,
          emitDeclarationOnly: true,
          incremental: false,
          allowJs: false,
          rootDir: toPosix(relative(OUT, ROOT)),
          outDir: "./types",
          plugins: [],
        },
        include: ["./scss.d.ts", toPosix(relative(OUT, join(ROOT, "global.d.ts"))), ...components.map(([, f]) => toPosix(relative(OUT, f)))],
        exclude: [],
      },
      null,
      2,
    ),
  );
  try {
    execFileSync(join(ROOT, "node_modules/.bin/tsc"), ["-p", tsconfig], { stdio: "pipe" });
  } catch (error) {
    const output = `${error.stdout ?? ""}${error.stderr ?? ""}`;
    if (!existsSync(typesDir)) throw new Error(`tsc emitted no declarations:\n${output}`);
    process.stderr.write(`tsc reported type errors (declarations still emitted):\n${output}\n`);
  }
  for (const file of walk(typesDir).filter((f) => f.endsWith(".d.ts"))) {
    const text = readFileSync(file, "utf8").replace(/(["'])@\/([^"']+)\1/g, (_, q, spec) => {
      const target = join(typesDir, "src", spec);
      return `${q}${relImport(dirname(file), target)}${q}`;
    });
    writeFileSync(file, text);
  }
  const index = components.map(([name, file]) => {
    const target = join(typesDir, relative(ROOT, file));
    return `export { default as ${name} } from ${JSON.stringify(relImport(typesDir, target))};`;
  });
  writeFileSync(join(typesDir, "index.d.ts"), index.join("\n") + "\n");
}

const DOCS_SRC = join(ROOT, ".design-sync/docs");
const TYPE_DECL = /^(?:export )?(?:declare )?(?:interface|type|enum|const enum)\s+([A-Z][A-Za-z0-9_]*)\b/;
const INHERITED_ELEMENTS = {
  HTMLInputElement: ["`<input>`", ["placeholder", "value", "defaultValue", "onChange", "onFocus", "onBlur", "name", "autoFocus"]],
  HTMLTextAreaElement: ["`<textarea>`", ["placeholder", "value", "defaultValue", "onChange", "onFocus", "onBlur", "rows", "name"]],
  HTMLButtonElement: ["`<button>`", ["onClick", "type", "aria-label", "aria-pressed", "title", "id"]],
  HTMLAnchorElement: ["`<a>`", ["href", "target", "rel", "onClick"]],
  HTMLDivElement: ["`<div>`", ["onClick", "id", "style", "role", "aria-label"]],
  HTMLSpanElement: ["`<span>`", ["onClick", "id", "style", "title"]],
  HTMLElement: ["HTML 요소", ["onClick", "id", "style", "aria-label"]],
};

function blockAt(lines, start) {
  let depth = 0;
  const out = [];
  for (let i = start; i < lines.length; i++) {
    const line = lines[i];
    out.push(line);
    depth += (line.match(/[{(]/g) ?? []).length - (line.match(/[})]/g) ?? []).length;
    if (depth <= 0 && /[;}]\s*$/.test(line)) break;
  }
  return out.join("\n");
}

function collectTypeDeclarations(typesDir) {
  const decls = new Map();
  for (const file of walk(typesDir).filter((f) => f.endsWith(".d.ts"))) {
    const lines = readFileSync(file, "utf8").split("\n");
    lines.forEach((line, i) => {
      const match = line.match(TYPE_DECL);
      if (match && !decls.has(match[1])) decls.set(match[1], blockAt(lines, i).replace(/^(?:export )?(?:declare )?/, ""));
    });
  }
  return decls;
}

function propsTypeName(file) {
  const dts = join(OUT, "types", relative(ROOT, file)).replace(/\.tsx$/, ".d.ts");
  if (!existsSync(dts)) return null;
  return readFileSync(dts, "utf8").match(/export default function \w+\([^)]*?:\s*([A-Z]\w*)\)/s)?.[1] ?? null;
}

function typesAppendix(exportName, propsName, decls) {
  const own = propsName && decls.get(propsName);
  if (!own) return "";
  const seen = new Set([propsName]);
  const related = [];
  const queue = [own];
  while (queue.length) {
    for (const [, name] of queue.shift().matchAll(/\b([A-Z][A-Za-z0-9_]*)\b/g)) {
      if (seen.has(name) || !decls.has(name)) continue;
      seen.add(name);
      related.push(decls.get(name));
      queue.push(decls.get(name));
    }
  }
  const inherited = [...own.matchAll(/(?:React\.)?(\w*HTMLAttributes)<(\w+)>/g)]
    .map(([, , element]) => INHERITED_ELEMENTS[element])
    .filter(Boolean);
  const parts = [];
  if (inherited.length) {
    const [label, attrs] = inherited[0];
    parts.push(
      `## 기본 HTML 속성\n\n${exportName}는 ${label}의 표준 속성도 그대로 받습니다. 아래 Props에 없는 ${attrs.map((a) => `\`${a}\``).join(", ")} 같은 속성을 넘길 수 있습니다.\n`,
    );
  }
  if (related.length) {
    parts.push(`## 관련 타입\n\nProps가 가리키는 타입의 정의입니다.\n\n\`\`\`ts\n${related.join("\n\n")}\n\`\`\`\n`);
  }
  return parts.join("\n");
}

function writeDocs(components) {
  const typesDir = join(OUT, "types");
  const docsDir = join(OUT, "component-docs");
  mkdirSync(docsDir, { recursive: true });
  const decls = collectTypeDeclarations(typesDir);
  const missing = [];
  for (const [name, file] of components) {
    const authoredPath = join(DOCS_SRC, `${name}.md`);
    const authored = existsSync(authoredPath) ? readFileSync(authoredPath, "utf8").trim() : "";
    if (!authored) missing.push(name);
    const appendix = typesAppendix(name, propsTypeName(file) ?? `${basename(file, ".tsx")}Props`, decls);
    const body = [authored, appendix].filter(Boolean).join("\n\n");
    if (body) writeFileSync(join(docsDir, `${name}.md`), body + "\n");
  }
  if (missing.length) process.stderr.write(`no authored doc in .design-sync/docs for: ${missing.join(", ")}\n`);
}

function stripComponentJsdoc() {
  for (const file of walk(join(OUT, "types")).filter((f) => f.endsWith(".d.ts"))) {
    const text = readFileSync(file, "utf8");
    const next = text.replace(/\/\*\*(?:(?!\*\/)[\s\S])*\*\/\s*\n(?=export default function |declare function [A-Z])/g, "");
    if (next !== text) writeFileSync(file, next);
  }
}

function writePackageJson() {
  const version = JSON.parse(readFileSync(join(ROOT, "package.json"), "utf8")).version;
  writeFileSync(
    join(OUT, "package.json"),
    JSON.stringify({ name: PACKAGE_NAME, version, private: true, module: "dist/index.js", types: "types/index.d.ts", style: "dist/index.css" }, null, 2) + "\n",
  );
}

rmSync(OUT, { recursive: true, force: true });
mkdirSync(OUT, { recursive: true });
const components = discoverComponents();
const entry = writeEntry(components);
await bundle(entry);
emitTypes(components);
stripComponentJsdoc();
writeDocs(components);
writePackageJson();
console.log(`built ${PACKAGE_NAME}: ${components.length} components -> ${toPosix(relative(ROOT, OUT))}`);
