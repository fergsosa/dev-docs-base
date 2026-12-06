import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { Marked, Renderer } from "marked";

const SCRIPT_FILE = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(SCRIPT_FILE), "..");
const CONTENT_DIR = path.join(ROOT, "content");
const TEMPLATE_FILE = path.join(ROOT, "src/templates/page.html");
const DIST_DIR = path.join(ROOT, "dist");
const isMain = process.argv[1] && path.resolve(process.argv[1]) === SCRIPT_FILE;

const EXTERNAL_LINK_ICON = '<span class="icon-external" aria-hidden="true"></span>';
const COPY_CODE_FLAG = "copy";
const defaultRenderer = new Renderer();
const isExternalHref = (href) => /^https?:\/\//i.test(href);

const getOrder = (name) => Number(name.match(/^(\d+)-/)?.[1] ?? Infinity);

const getIndexOrder = (name) => (name === "index.md" ? -1 : 0);

const getSlug = (name) => name
  .replace(/\.md$/, "")
  .replace(/^\d+-/, "")
  .toLowerCase()
  .replace(/[\s_]+/g, "-");

const escapeHtml = (value) => value
  .replaceAll("&", "&amp;")
  .replaceAll("<", "&lt;")
  .replaceAll(">", "&gt;")
  .replaceAll('"', "&quot;")
  .replaceAll("'", "&#39;");

const getTitle = (markdown) => markdown.match(/^#\s+(.+)$/m)?.[1].trim() ?? "Documentación";

const capitalize = (value) => value.charAt(0).toUpperCase() + value.slice(1);

const CONNECTORS = new Set(["y", "de", "del", "la", "el", "los", "las"]);

const formatArea = (area) => area
  .split("-")
  .map((word, index) => (index > 0 && CONNECTORS.has(word) ? word : capitalize(word)))
  .join(" ");

const stripMarkdown = (value) => value
  .replace(/!\[([^\]]*)\]\([^)]*\)/g, "$1")
  .replace(/\[([^\]]+)\]\([^)]*\)/g, "$1")
  .replace(/[`*~]/g, "")
  .replace(/<[^>]+>/g, "")
  .trim();

const getHeadingSlug = (text, usedSlugs) => {
  const base = stripMarkdown(text)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "") || "seccion";

  let slug = base;
  let index = 2;

  while (usedSlugs.has(slug)) {
    slug = `${base}-${index}`;
    index += 1;
  }

  usedSlugs.add(slug);

  return slug;
};

const renderMarkdown = (markdown) => {
  const headings = [];
  const usedSlugs = new Set();

  const marked = new Marked({
    renderer: {
      heading({ tokens, depth, text }) {
        const body = this.parser.parseInline(tokens);

        if (depth === 1) {
          return `<h1>${body}</h1>\n`;
        }

        const id = getHeadingSlug(text, usedSlugs);

        if (depth === 2) {
          headings.push({ depth, id, text: stripMarkdown(text) });
        }

        return `<h${depth} id="${id}">${body}</h${depth}>\n`;
      },
      link(token) {
        const html = defaultRenderer.link.call(this, token);
        const hasImage = token.tokens?.some((child) => child.type === "image") ?? false;

        if (!isExternalHref(token.href) || hasImage) return html;

        return html.replace(/<\/a>$/, `${EXTERNAL_LINK_ICON}</a>`);
      },
      code(token) {
        const html = defaultRenderer.code.call(this, token);
        const words = (token.lang ?? "").trim().split(/\s+/).filter(Boolean);

        if (!words.includes(COPY_CODE_FLAG)) return html;

        const language = words.find((word) => word !== COPY_CODE_FLAG) ?? "";
        const languageTag = language
          ? `<span class="code-block-lang">${escapeHtml(language)}</span>`
          : "";

        return `<div class="code-block">
  <div class="code-block-bar">
    ${languageTag}
    <button class="code-block-copy" type="button" aria-label="Copiar código" data-copy-code>
      <span class="code-block-icon" aria-hidden="true"></span>
      <span class="code-block-label" aria-live="polite">Copiar</span>
    </button>
  </div>
  ${html.trimEnd()}
</div>
`;
      },
    },
  });

  return { html: marked.parse(markdown), headings };
};

const buildToc = (headings) => {
  if (headings.length === 0) return "";

  const items = headings
    .map(({ id, text }) => `<li><a href="#${id}" data-toc-link>${escapeHtml(text)}</a></li>`)
    .join("\n            ");

  return `<nav class="page-toc" aria-label="Índice de la página">
          <p class="page-toc-title">En esta página</p>
          <ul class="page-toc-list">
            ${items}
          </ul>
        </nav>`;
};

const buildNavTree = (pages) => {
  const rootPages = pages.filter((page) => !page.area);
  const categories = new Map();

  for (const page of pages) {
    if (!page.area) continue;
    if (!categories.has(page.area)) categories.set(page.area, []);
    categories.get(page.area).push(page);
  }

  const tree = [];

  for (const page of rootPages) {
    tree.push({ type: "page", page });
  }

  for (const [area, items] of categories) {
    items.sort((a, b) => a.order - b.order || a.name.localeCompare(b.name, "es"));
    tree.push({
      type: "category",
      area,
      title: formatArea(area),
      items,
    });
  }

  return tree;
};

const renderNavLink = (page, base, isActive) => {
  const href = page.area
    ? `${base}${page.area}/${page.slug}.html`
    : `${base}${page.slug}.html`;
  const url = page.area ? `${page.area}/${page.slug}.html` : `${page.slug}.html`;
  const activeAttr = isActive ? ' aria-current="page" class="is-active"' : "";
  return `<li class="nav-item"><a href="${escapeHtml(href)}"${activeAttr} data-nav-link data-nav-url="${escapeHtml(url)}">${escapeHtml(page.title)}</a></li>`;
};

const renderNavTree = (tree, base, currentSlug, currentArea) => {
  const items = tree
    .map((node) => {
      if (node.type === "page") {
        const isActive = !currentArea && currentSlug === node.page.slug;
        return renderNavLink(node.page, base, isActive);
      }

      const isCategoryActive = currentArea === node.area;
      const openAttr = isCategoryActive ? " open" : "";
      const categoryItems = node.items
        .map((page) => {
          const isActive = currentArea === node.area && currentSlug === page.slug;
          return renderNavLink(page, base, isActive);
        })
        .join("\n          ");

      return `<details class="nav-category${isCategoryActive ? " is-open" : ""}"${openAttr}>
  <summary class="nav-category-summary" data-nav-toggle>
    <span class="nav-category-title">${escapeHtml(node.title)}</span>
  </summary>
  <ul class="nav-category-list">
    ${categoryItems}
  </ul>
</details>`;
    })
    .join("\n  ");

  return `<ul class="site-nav-list">
  ${items}
</ul>`;
};

const buildSearchIndex = (pages) => pages.map((page) => ({
  title: page.title,
  area: page.area,
  areaTitle: page.area ? formatArea(page.area) : "General",
  url: page.area ? `${page.area}/${page.slug}.html` : `${page.slug}.html`,
}));

const collectPages = async () => {
  const entries = await readdir(CONTENT_DIR, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (entry.isFile() && entry.name.endsWith(".md")) {
      files.push({ area: "", name: entry.name });
      continue;
    }

    if (!entry.isDirectory()) continue;

    const areaEntries = await readdir(path.join(CONTENT_DIR, entry.name), { withFileTypes: true });

    for (const areaEntry of areaEntries) {
      if (areaEntry.isFile() && areaEntry.name.endsWith(".md")) {
        files.push({ area: entry.name, name: areaEntry.name });
      }
    }
  }

  const pages = await Promise.all(files.map(async ({ area, name }) => {
    const markdown = await readFile(path.join(CONTENT_DIR, area, name), "utf8");
    const { html, headings } = renderMarkdown(markdown);
    return {
      area,
      name,
      slug: getSlug(name),
      order: getOrder(name),
      title: getTitle(markdown),
      html,
      headings,
    };
  }));

  return pages.sort((a, b) =>
    a.area.localeCompare(b.area, "es")
    || getIndexOrder(a.name) - getIndexOrder(b.name)
    || a.order - b.order
    || a.name.localeCompare(b.name, "es"));
};

const renderPage = (template, page, pages) => {
  const base = page.area ? "../" : "";
  const navTree = buildNavTree(pages);

  return template
    .replaceAll("{{title}}", escapeHtml(page.title))
    .replaceAll("{{base}}", base)
    .replaceAll("{{nav}}", renderNavTree(navTree, base, page.slug, page.area))
    .replaceAll("{{toc}}", buildToc(page.headings))
    .replaceAll("{{content}}", page.html);
};

const getOutputFile = (page) => path.join(DIST_DIR, page.area, `${page.slug}.html`);

const assertUniqueOutputs = (pages) => {
  const files = new Map();

  for (const page of pages) {
    const file = getOutputFile(page);
    const source = path.join(page.area, page.name);

    if (files.has(file)) {
      throw new Error(
        `Dos documentos generan la misma página: "${files.get(file)}" y "${source}" (${path.relative(ROOT, file)})`,
      );
    }

    files.set(file, source);
  }
};

const writePages = async (pages, template) => {
  for (const page of pages) {
    const file = getOutputFile(page);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, renderPage(template, page, pages), "utf8");
  }
};

const copyAssets = async () => {
  await cp(path.join(ROOT, "src/css"), path.join(DIST_DIR, "css"), { recursive: true });
  await cp(path.join(ROOT, "src/js"), path.join(DIST_DIR, "js"), { recursive: true });
  await cp(path.join(ROOT, "src/img"), path.join(DIST_DIR, "img"), { recursive: true });
  await cp(path.join(ROOT, "src/font"), path.join(DIST_DIR, "font"), { recursive: true });
};

async function build() {
  try {
    await rm(DIST_DIR, { recursive: true, force: true });

    const [template, pages] = await Promise.all([
      readFile(TEMPLATE_FILE, "utf8"),
      collectPages(),
    ]);

    assertUniqueOutputs(pages);
    await writePages(pages, template);
    await copyAssets();
    await writeFile(
      path.join(DIST_DIR, "search-index.json"),
      JSON.stringify(buildSearchIndex(pages)),
      "utf8",
    );
    console.log(`Build completado: ${pages.length} página(s) en dist/.`);
  } catch (error) {
    console.error("build:", error);
    process.exitCode = 1;
  }
}

if (isMain) build();

export default build;
