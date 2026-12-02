import { createServer } from "node:http";
import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { extname, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const base = fileURLToPath(new URL(".", import.meta.url));
const website = resolve(base, "dist");
const storybook = resolve(base, "storybook-static");
const contentTypes = {
  ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8", ".json": "application/json",
  ".png": "image/png", ".svg": "image/svg+xml", ".woff2": "font/woff2",
};

export const server = createServer(async (request, response) => {
  try {
    const pathname = decodeURIComponent(new URL(request.url, "http://localhost").pathname);
    const useStorybook = pathname.startsWith("/storybook/");
    const root = useStorybook ? storybook : website;
    const relative = useStorybook ? pathname.slice("/storybook/".length) : pathname.slice(1);
    const file = extname(relative) ? resolve(root, relative) : resolve(root, "index.html");
    if (!file.startsWith(root + sep) || !(await stat(file)).isFile()) {
      response.writeHead(404).end();
      return;
    }
    response.setHeader("Content-Type", contentTypes[extname(file)] ?? "application/octet-stream");
    const stream = createReadStream(file);
    stream.on("error", () => response.destroy());
    stream.pipe(response);
  } catch {
    response.writeHead(404).end();
  }
});

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const port = Number(process.env.PREVIEW_PORT ?? 4173);
  server.listen(port, "127.0.0.1", () => {
    console.log(`Website: http://127.0.0.1:${port}/`);
    console.log(`Storybook: http://127.0.0.1:${port}/storybook/`);
  });
}
