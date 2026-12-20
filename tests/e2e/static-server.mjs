import { createReadStream, existsSync, readFileSync, statSync } from "node:fs";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { parse } from "yaml";

const root = resolve(process.cwd(), "out");
const indexPath = join(root, "index.html");

if (!existsSync(indexPath)) {
  console.error("Missing out/index.html. Run `npm run build` before starting the E2E server.");
  process.exit(1);
}

const blueprint = parse(readFileSync(resolve(process.cwd(), "render.yaml"), "utf8"));
const service = blueprint.services.find((entry) => entry.type === "web") ?? blueprint.services[0];
const redirects = (service?.routes ?? []).filter((route) => route.type === "redirect");
const headerRules = service?.headers ?? [];
const port = Number(process.env.PORT ?? 4173);

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".mp3": "audio/mpeg",
  ".mp4": "video/mp4",
  ".pdf": "application/pdf",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".woff2": "font/woff2",
  ".xml": "application/xml; charset=utf-8",
};

function matchesPattern(pattern, pathname) {
  if (pattern === "/*") return true;
  if (pattern.endsWith("/*")) {
    return pathname.startsWith(pattern.slice(0, -1));
  }
  return pathname === pattern;
}

function applyHeaders(res, pathname) {
  for (const rule of headerRules) {
    if (rule.path && matchesPattern(rule.path, pathname)) {
      res.setHeader(rule.name, rule.value);
    }
  }
}

function findFile(pathname) {
  let decoded;
  try {
    decoded = decodeURIComponent(pathname);
  } catch {
    return null;
  }

  const candidates = [];
  if (decoded === "/") {
    candidates.push("index.html");
  } else {
    const trimmed = decoded.replace(/^\/+/, "");
    if (trimmed.endsWith("/")) {
      candidates.push(join(trimmed, "index.html"));
    } else {
      candidates.push(trimmed, `${trimmed}.html`, join(trimmed, "index.html"));
    }
  }

  for (const candidate of candidates) {
    const filePath = resolve(root, candidate);
    if (!filePath.startsWith(`${root}${sep}`)) continue;
    if (existsSync(filePath) && statSync(filePath).isFile()) return filePath;
  }
  return null;
}

const server = createServer((req, res) => {
  const url = new URL(req.url ?? "/", "http://127.0.0.1");
  const pathname = url.pathname;

  applyHeaders(res, pathname);

  for (const rule of redirects) {
    if (matchesPattern(rule.source, pathname)) {
      res.statusCode = 301;
      res.setHeader("Location", rule.destination);
      res.end();
      return;
    }
  }

  const filePath = findFile(pathname);
  if (!filePath) {
    res.statusCode = 404;
    const notFoundPath = join(root, "404.html");
    if (existsSync(notFoundPath)) {
      res.setHeader("Content-Type", "text/html; charset=utf-8");
      createReadStream(notFoundPath).pipe(res);
    } else {
      res.setHeader("Content-Type", "text/plain; charset=utf-8");
      res.end("Not Found");
    }
    return;
  }

  res.statusCode = 200;
  res.setHeader("Content-Type", MIME_TYPES[extname(filePath).toLowerCase()] ?? "application/octet-stream");
  createReadStream(filePath).pipe(res);
});

server.listen(port, "127.0.0.1", () => {
  console.log(`Static test server listening on http://127.0.0.1:${port}`);
});
