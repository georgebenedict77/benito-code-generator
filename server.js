const fs = require("fs");
const path = require("path");
const http = require("http");
const { URL } = require("url");
const workspaceManager = require("./server/workspaceManager");
const { renderPreviewDocument } = require("./server/previewServer");
const { getGeneratorRuntime } = require("./server/openaiClient");

const PORT = Number(process.env.PORT || 3000);
const PUBLIC_DIR = path.join(__dirname, "public");
const WORKSPACE_ID = "project-001";

const MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".ico": "image/x-icon",
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(JSON.stringify(payload));
}

function sendText(response, statusCode, content, contentType) {
  response.writeHead(statusCode, {
    "Content-Type": contentType || "text/plain; charset=utf-8",
    "Cache-Control": "no-store",
  });
  response.end(content);
}

function notFound(response) {
  sendJson(response, 404, {
    error: "Not found",
  });
}

function badRequest(response, message) {
  sendJson(response, 400, {
    error: message,
  });
}

function readRequestBody(request) {
  return new Promise((resolve, reject) => {
    let body = "";

    request.on("data", (chunk) => {
      body += chunk.toString();

      if (body.length > 2 * 1024 * 1024) {
        reject(new Error("Request body too large."));
      }
    });

    request.on("end", () => {
      if (!body) {
        resolve({});
        return;
      }

      try {
        resolve(JSON.parse(body));
      } catch (error) {
        reject(new Error("Invalid JSON request body."));
      }
    });

    request.on("error", reject);
  });
}

function serveStaticFile(response, pathname) {
  const normalizedPath = pathname === "/" ? "/index.html" : pathname;
  const absolutePath = path.join(PUBLIC_DIR, normalizedPath);
  const publicRoot = path.resolve(PUBLIC_DIR);
  const resolvedPath = path.resolve(absolutePath);

  if (
    resolvedPath !== publicRoot &&
    !resolvedPath.startsWith(`${publicRoot}${path.sep}`)
  ) {
    notFound(response);
    return;
  }

  if (!fs.existsSync(resolvedPath) || fs.statSync(resolvedPath).isDirectory()) {
    notFound(response);
    return;
  }

  const extension = path.extname(resolvedPath).toLowerCase();
  const contentType = MIME_TYPES[extension] || "application/octet-stream";
  sendText(response, 200, fs.readFileSync(resolvedPath), contentType);
}

async function handleApiRequest(request, response, url) {
  if (request.method === "GET" && url.pathname === "/api/workspace") {
    const state = workspaceManager.getWorkspaceState(WORKSPACE_ID);
    sendJson(response, 200, state);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/prompt") {
    const body = await readRequestBody(request);

    if (!body.prompt || !String(body.prompt).trim()) {
      badRequest(response, "Prompt is required.");
      return;
    }

    const state = await workspaceManager.applyPrompt(
      WORKSPACE_ID,
      String(body.prompt).trim()
    );

    sendJson(response, 200, state);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/file") {
    const body = await readRequestBody(request);
    const filePath = String(body.path || "").trim();

    if (!filePath) {
      badRequest(response, "File path is required.");
      return;
    }

    const state = workspaceManager.updateFile(
      WORKSPACE_ID,
      filePath,
      String(body.content || "")
    );

    sendJson(response, 200, state);
    return;
  }

  if (request.method === "POST" && url.pathname === "/api/action") {
    const body = await readRequestBody(request);
    const action = String(body.action || "").trim();

    if (!action) {
      badRequest(response, "Action is required.");
      return;
    }

    const state = await workspaceManager.runAction(WORKSPACE_ID, action);
    sendJson(response, 200, state);
    return;
  }

  if (request.method === "GET" && url.pathname === `/preview/${WORKSPACE_ID}`) {
    const bundle = workspaceManager.getWorkspaceBundle(WORKSPACE_ID);
    sendText(response, 200, renderPreviewDocument(bundle), "text/html; charset=utf-8");
    return;
  }

  if (request.method === "GET" && url.pathname === "/health") {
    sendJson(response, 200, {
      ok: true,
      workspace: WORKSPACE_ID,
      engine: getGeneratorRuntime(),
    });
    return;
  }

  notFound(response);
}

workspaceManager.ensureWorkspace(WORKSPACE_ID);

const server = http.createServer(async (request, response) => {
  try {
    const url = new URL(request.url, `http://${request.headers.host || "localhost"}`);

    if (url.pathname === "/health" || url.pathname.startsWith("/api/")) {
      await handleApiRequest(request, response, url);
      return;
    }

    if (url.pathname.startsWith("/preview/")) {
      await handleApiRequest(request, response, url);
      return;
    }

    serveStaticFile(response, url.pathname);
  } catch (error) {
    sendJson(response, 500, {
      error: error.message || "Internal server error.",
    });
  }
});

function listenOnPort(port) {
  const handleListening = () => {
    server.off("error", handleError);
    console.log(`Benito Code Generator running at http://localhost:${port}`);
  };

  const handleError = (error) => {
    server.off("listening", handleListening);

    if (error.code === "EADDRINUSE" && !process.env.PORT && port < 3010) {
      listenOnPort(port + 1);
      return;
    }

    throw error;
  };

  server.once("listening", handleListening);
  server.once("error", handleError);
  server.listen(port);
}

listenOnPort(PORT);
