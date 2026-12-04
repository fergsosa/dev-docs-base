import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPT_FILE = fileURLToPath(import.meta.url);
const ROOT = path.resolve(path.dirname(SCRIPT_FILE), "..");
const DIST_DIR = path.join(ROOT, "dist");
const PORT = Number(process.env.PORT ?? 4173);
const isMain = process.argv[1] && path.resolve(process.argv[1]) === SCRIPT_FILE;

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
};

const getContentType = (filePath) => MIME_TYPES[path.extname(filePath)] ?? "application/octet-stream";

const resolveFile = async (pathname) => {
  const decoded = decodeURIComponent(pathname);
  const relative = decoded === "/" ? "index.html" : decoded.replace(/^\/+/, "");
  const candidate = path.resolve(DIST_DIR, relative);

  if (!candidate.startsWith(`${DIST_DIR}${path.sep}`)) return null;

  try {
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
      response.writeHead(404, { "content-type": "text/plain; charset=utf-8" });
      response.end("No encontrado");
      return;
    }

    try {
      const body = await readFile(file);
      response.writeHead(200, { "content-type": getContentType(file) });
      response.end(body);
    } catch (error) {
      console.error("serve:", error);
      response.writeHead(500, { "content-type": "text/plain; charset=utf-8" });
      response.end("Error interno");
    }
  });

  server.listen(port, () => console.log(`Sirviendo dist/ en http://localhost:${port}`));
  return server;
}

if (isMain) serve();

export default serve;
