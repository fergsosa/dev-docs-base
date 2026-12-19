import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_FILE = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(SCRIPT_FILE), "..");
const DIST_DIR = path.join(ROOT, "dist");
const IMG_DIR = path.join(ROOT, "src", "img");
const PORT = Number(process.env.PORT ?? 4173);
const isMain = process.argv[1] && path.resolve(process.argv[1]) === SCRIPT_FILE;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".woff2": "font/woff2",
  ".avif": "image/avif",
  ".webp": "image/webp",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

const getContentType = (filePath) =>
  MIME_TYPES[path.extname(filePath).toLowerCase()] ??
  "application/octet-stream";

const getEtag = (info) => `W/"${info.size}-${info.mtimeMs}"`;

const resolveFile = async (pathname) => {
  try {
    const decoded = decodeURIComponent(pathname);
    const relative =
      decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");

    // Las imágenes salen de src/img; todo lo demás, de dist
    const isImage = relative.startsWith("src/img/");
    const baseDir = isImage ? IMG_DIR : DIST_DIR;
    const candidate = path.resolve(isImage ? ROOT : DIST_DIR, relative);

    // Evita acceder a archivos fuera de la carpeta permitida
    if (!candidate.startsWith(`${baseDir}${path.sep}`)) return null;

    const info = await stat(candidate);
    return info.isDirectory() ? path.join(candidate, "index.html") : candidate;
  } catch {
    return null;
  }
};

function serve(port = PORT) {
  const server = createServer(async (request, response) => {
    const url = new URL(request.url ?? "/", "http://localhost");
    const file = await resolveFile(url.pathname);

    if (!file) {
      console.warn("404:", url.pathname);
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("No encontrado");
      return;
    }

    try {
      const info = await stat(file);
      const etag = getEtag(info);
      const headers = {
        "cache-control": "no-cache",
        "content-type": getContentType(file),
        etag,
      };

      if (request.headers["if-none-match"] === etag) {
        response.writeHead(304, headers);
        response.end();
        return;
      }

      const body = await readFile(file);
      response.writeHead(200, headers);
      response.end(body);
    } catch (error) {
      console.error("serve:", error);
      response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      response.end("Error interno");
    }
  });

  server.listen(port, () =>
    console.log(`Sirviendo dist/ y src/img/ en http://localhost:${port}`),
  );
  return server;
}

if (isMain) serve();

export default serve;
