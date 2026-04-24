const fs = require("fs");
const http = require("http");
const path = require("path");
const { once } = require("events");
const { spawn, spawnSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const PORT = 3210;
const FILES_TO_CHECK = [
  "server.js",
  "server/ai.js",
  "server/fileWriter.js",
  "server/openaiClient.js",
  "server/previewServer.js",
  "server/workspaceManager.js",
  "public/app.js",
];

function assert(condition, message) {
  if (!condition) {
    throw new Error(message);
  }
}

function syntaxCheck(relativePath) {
  const absolutePath = path.join(ROOT, relativePath);
  assert(fs.existsSync(absolutePath), `Missing file: ${relativePath}`);

  const result = spawnSync(process.execPath, ["--check", absolutePath], {
    cwd: ROOT,
    encoding: "utf8",
  });

  if (result.status !== 0) {
    throw new Error(
      `Syntax check failed for ${relativePath}\n${result.stderr || result.stdout}`
    );
  }
}

function request(route) {
  return new Promise((resolve, reject) => {
    const req = http.request(
      {
        hostname: "127.0.0.1",
        port: PORT,
        path: route,
        method: "GET",
      },
      (response) => {
        let body = "";

        response.setEncoding("utf8");
        response.on("data", (chunk) => {
          body += chunk;
        });
        response.on("end", () => {
          resolve({
            statusCode: response.statusCode || 0,
            body,
          });
        });
      }
    );

    req.on("error", reject);
    req.end();
  });
}

async function waitForServer(serverProcess) {
  const timeoutAt = Date.now() + 20000;

  while (Date.now() < timeoutAt) {
    if (serverProcess.exitCode !== null) {
      throw new Error(`Server exited early with code ${serverProcess.exitCode}.`);
    }

    try {
      const response = await request("/health");

      if (response.statusCode === 200) {
        return;
      }
    } catch (error) {
      await new Promise((resolve) => setTimeout(resolve, 350));
    }
  }

  throw new Error("Timed out waiting for the local server health check.");
}

async function stopServer(serverProcess) {
  if (!serverProcess || serverProcess.exitCode !== null) {
    return;
  }

  if (process.platform === "win32") {
    spawnSync("taskkill", ["/pid", String(serverProcess.pid), "/f", "/t"], {
      stdio: "ignore",
    });
    return;
  }

  serverProcess.kill("SIGTERM");
  await once(serverProcess, "exit");
}

async function main() {
  FILES_TO_CHECK.forEach(syntaxCheck);

  const serverProcess = spawn(process.execPath, ["server.js"], {
    cwd: ROOT,
    env: {
      ...process.env,
      PORT: String(PORT),
    },
    stdio: ["ignore", "pipe", "pipe"],
  });

  let stderr = "";
  serverProcess.stderr.on("data", (chunk) => {
    stderr += chunk.toString();
  });

  try {
    await waitForServer(serverProcess);

    const healthResponse = await request("/health");
    assert(healthResponse.statusCode === 200, "Health endpoint did not return 200.");

    const health = JSON.parse(healthResponse.body);
    assert(health.ok === true, "Health endpoint did not report ok=true.");
    assert(
      health.workspace === "project-001",
      "Health endpoint did not return the expected workspace."
    );

    const workspaceResponse = await request("/api/workspace");
    assert(
      workspaceResponse.statusCode === 200,
      "Workspace endpoint did not return 200."
    );

    const workspace = JSON.parse(workspaceResponse.body);
    assert(
      Array.isArray(workspace.files) && workspace.files.length === 3,
      "Workspace payload does not expose the expected three editable files."
    );
    assert(
      workspace.previewUrl === "/preview/project-001",
      "Workspace payload does not expose the expected preview URL."
    );

    const previewResponse = await request("/preview/project-001");
    assert(previewResponse.statusCode === 200, "Preview endpoint did not return 200.");
    assert(
      previewResponse.body.includes("<!DOCTYPE html>"),
      "Preview document is missing a doctype."
    );
    assert(
      previewResponse.body.includes("Signal Foundry") ||
        previewResponse.body.includes("Custom Website"),
      "Preview document did not include expected seeded content."
    );
    assert(
      previewResponse.body.includes("<style id=\"benito-preview-style\">"),
      "Preview document did not inline workspace CSS as expected."
    );
  } catch (error) {
    throw new Error(
      `${error.message}${stderr ? `\n\nServer stderr:\n${stderr.trim()}` : ""}`
    );
  } finally {
    await stopServer(serverProcess);
  }

  console.log("Benito Code Generator checks passed.");
}

main().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
