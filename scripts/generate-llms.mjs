/**
 * Generate static/llms.txt and static/llms-full.txt from the published
 * documentation version, so the site serves both at its root:
 *
 *   https://doc.expresso-ts.com/llms.txt       curated index for LLM agents
 *   https://doc.expresso-ts.com/llms-full.txt  every page, plain markdown
 *
 * Runs before `docusaurus build` and `docusaurus start` (see package.json).
 * The outputs are generated files and are not committed; the docs are the
 * single source of truth. Format follows https://llmstxt.org.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const SITE = "https://doc.expresso-ts.com";
const VERSIONS = JSON.parse(fs.readFileSync(path.join(ROOT, "versions.json"), "utf8"));
// The same switch as src/release.ts: 5.0 is current once it is in versions.json.
const V5_IS_OUT = VERSIONS.includes("5.0.0");
const VERSION = V5_IS_OUT ? "5.0.0" : VERSIONS[0];
const DOCS_DIR = path.join(ROOT, "versioned_docs", `version-${VERSION}`);
const OUT_DIR = path.join(ROOT, "static");

// Hand-written head: what an agent must know before reading any page.
const HEAD_V4 = `# ExpressoTS

> TypeScript-first Node.js framework built on Express 5: dependency injection,
> lifecycle hooks, providers, guards, interceptors, events, and a testing
> toolkit. Ships as @expressots/core, @expressots/adapter-express and the
> @expressots/cli scaffolder. Requires Node >= 20.19 (Bun is supported).

This file indexes the documentation for the current major (${VERSION.split(".")[0]}.x).
The full text of every page is at ${SITE}/llms-full.txt.

## Write code for v4, not v3

The entry point is \`bootstrap\`:

\`\`\`ts
import { bootstrap } from "@expressots/core";
import { App } from "./app"; // class App extends AppExpress

void bootstrap(App);
\`\`\`

Names removed in v4 that models trained on v3 still produce:

- \`AppFactory\` / \`AppFactory.create()\` -> use \`await bootstrap(App)\`. Since 4.3.0
  importing it compiles to an error that names the replacement.
- \`InMemoryDataProvider\` / \`InMemoryDataTable\` -> \`InMemoryDBProvider\`
- \`LazyServiceIdentifer\` (typo alias) -> \`LazyServiceIdentifier\`
- \`AppContainer#viewContainerBindings\` -> \`introspect()\` or \`getFormattedBindingsView()\`
- \`.env\` is no longer loaded implicitly -> call \`loadEnvSync()\` before \`bootstrap\`,
  or pass \`envFileConfig\` to \`bootstrap\`.

Every scaffolded project carries an AGENTS.md with these rules, and
\`expressots llms\` prints the guidance matching the installed package version.
`;

const HEAD_V5 = `# ExpressoTS

> ExpressoTS 5: a TypeScript framework for HTTP services on Node, Bun, Deno and
> Workers. The API is @expressots/core, the server is @expressots/micro, and
> \`npx @expressots/cli new\` starts a project. Requires Node.js 22 or later
> for the packages, 22.15 or later for a new project, which has Studio.

This file indexes the documentation of 5.x.
The full text of every page is at ${SITE}/llms-full.txt.

## Write code for v5

\`\`\`ts
import {
  GET, controller, createApp, createModule, inject, provideSingleton, requireAuth,
} from "@expressots/core";
import { serve } from "@expressots/micro/node";
import { z } from "zod";

@provideSingleton()
class UserRepository {
  find(id: string) { return { id }; }
}

@controller("/users")
class UserController {
  private readonly users = inject(UserRepository);

  @GET("/:id", { params: z.object({ id: z.string() }), public: true })
  find({ params }: { params: { id: string } }) { return this.users.find(params.id); }
}

const app = createApp([createModule([UserController])], { guards: [requireAuth()] });
serve(app, { port: 3000 });
\`\`\`

- A handler takes one object: \`{ body, params, query, headers, cookies, principal, request, env }\`.
  What it returns is the response. A failure you expect: \`throw new AppError(message, StatusCode.NotFound)\`.
- A module lists controllers and \`@onEvent\` handlers. A \`@provideSingleton()\` class needs none.
- With \`requireAuth()\` in \`createApp()\`, a route needs a caller unless it is \`public: true\`.
- A route with a guard needs \`authenticate\` in \`createApp()\`: a \`@provideSingleton()\` class
  whose \`authenticate(request)\` says who the caller is. Without it the start stops with EXP1007.
- Test with \`createTestApp(app)\` from \`@expressots/core/testing\`. It opens no port.
- After a change, run \`npx expressots check\`. Every framework error ends with \`Fix:\` and a code.
- Do not write v4 code (\`AppExpress\`, \`bootstrap\`, \`CreateModule\`, \`@body()\`, \`@inject\`, \`@Get\`),
  nor NestJS's names.

\`npx expressots llms\` prints the guidance of the installed version.

## A project on v4's API

If \`package.json\` has \`"@expressots/core": "npm:@expressots/compat@^5.0.0"\`, or core 4.x, the
project uses v4's API: write that, and read the pages under ${SITE}/docs/compat.
There v5 is \`@expressots/core/next\`. \`npx expressots upgrade\` moves a project to v5.
`;

const HEAD = V5_IS_OUT ? HEAD_V5 : HEAD_V4;

function read(file) {
  return fs.readFileSync(file, "utf8");
}

function frontmatter(source) {
  const match = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!match) return { data: {}, body: source };
  const data = {};
  for (const line of match[1].split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z_]+):\s*(.*)$/);
    if (kv) data[kv[1]] = kv[2].replace(/^["']|["']$/g, "");
  }
  return { data, body: source.slice(match[0].length) };
}

/** Strip MDX-only syntax so the text reads as plain markdown. */
function toMarkdown(body) {
  return body
    .replace(/^import .*$\n?/gm, "")
    .replace(/^export .*$\n?/gm, "")
    .replace(/^<\/?Tabs[^>]*>\s*$\n?/gm, "")
    .replace(/^<TabItem[^>]*label="([^"]*)"[^>]*>\s*$/gm, "**$1**")
    .replace(/^<\/TabItem>\s*$\n?/gm, "")
    .replace(/^:::(\w+)(?:\s+(.*))?$/gm, (_m, kind, title) => `> **${title || kind}**`)
    .replace(/^:::\s*$\n?/gm, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

function categoryMeta(dir) {
  const file = path.join(dir, "_category_.json");
  if (fs.existsSync(file)) {
    const meta = JSON.parse(read(file));
    return { label: meta.label ?? path.basename(dir), position: meta.position ?? 999 };
  }
  return { label: path.basename(dir), position: 999 };
}

function collect(dir, rel = "") {
  const entries = fs.readdirSync(dir, { withFileTypes: true });
  const docs = [];
  const subdirs = [];
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "img") subdirs.push(full);
      continue;
    }
    if (!/\.mdx?$/.test(entry.name)) continue;
    const { data, body } = frontmatter(read(full));
    const id = path.posix.join(rel, entry.name.replace(/\.mdx?$/, ""));
    const title = data.title ?? (body.match(/^#\s+(.+)$/m)?.[1] ?? id);
    docs.push({
      id,
      title,
      description: data.description ?? "",
      position: Number(data.sidebar_position ?? 999),
      unlisted: data.unlisted === "true",
      url: `${SITE}/docs/${V5_IS_OUT ? id.replace(/\/index$/, "") : id}`,
      markdown: toMarkdown(body),
    });
  }
  docs.sort((a, b) => a.position - b.position || a.title.localeCompare(b.title));
  const categories = subdirs
    .map((sub) => ({ ...categoryMeta(sub), ...collect(sub, path.posix.join(rel, path.basename(sub))) }))
    .sort((a, b) => a.position - b.position || a.label.localeCompare(b.label));
  return { docs, categories };
}

function renderIndex(node, depth = 2) {
  let out = "";
  // An unlisted page is not in the menu, so not in the index; llms-full.txt has it.
  for (const doc of node.docs.filter((doc) => !doc.unlisted)) {
    out += `- [${doc.title}](${doc.url})${doc.description ? `: ${doc.description}` : ""}\n`;
  }
  for (const category of node.categories) {
    out += `\n${"#".repeat(Math.min(depth, 4))} ${category.label}\n\n`;
    out += renderIndex(category, depth + 1);
  }
  return out;
}

function flatten(node) {
  return [...node.docs, ...node.categories.flatMap(flatten)];
}

const tree = collect(DOCS_DIR);
if (V5_IS_OUT) {
  // The introduction, then the framework; the pages about the project go last.
  const project = tree.docs.filter((doc) => doc.position > 0);
  tree.docs = tree.docs.filter((doc) => doc.position === 0);
  tree.categories.push({ label: "Project", docs: project, categories: [] });
}
const all = flatten(tree);

const index = `${HEAD}\n## Documentation (${VERSION.split(".")[0]}.x)\n\n${renderIndex(tree)}
## Optional

- [Everything in one file](${SITE}/llms-full.txt): all ${all.length} pages as plain markdown
- [GitHub repository](https://github.com/expressots/expressots)
- [Release notes](https://github.com/expressots/expressots/releases)
`;

const full =
  `# ExpressoTS documentation (${VERSION.split(".")[0]}.x), all pages\n\n` +
  `Generated from ${SITE}. Index and migration notes: ${SITE}/llms.txt\n\n` +
  all.map((doc) => `\n---\n\n# ${doc.title}\n\nSource: ${doc.url}\n\n${doc.markdown}\n`).join("");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.writeFileSync(path.join(OUT_DIR, "llms.txt"), index);
fs.writeFileSync(path.join(OUT_DIR, "llms-full.txt"), full);
console.log(`[llms] wrote static/llms.txt (${all.filter((doc) => !doc.unlisted).length} pages indexed) and static/llms-full.txt (${(full.length / 1024).toFixed(0)} KiB)`);
