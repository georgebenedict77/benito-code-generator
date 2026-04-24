const state = {
  workspace: null,
  filesByPath: {},
  currentFile: "index.html",
  saveTimeoutId: null,
  isPreviewVisible: false,
};

const queryParams = new URLSearchParams(window.location.search);
const previewMode = String(queryParams.get("previewMode") || "").toLowerCase();

const workspaceName = document.querySelector("#workspace-name");
const projectLabel = document.querySelector("#project-label");
const statusPill = document.querySelector("#status-pill");
const promptInput = document.querySelector("#prompt-input");
const promptSubmitButton = document.querySelector("#prompt-submit-btn");
const reviewButton = document.querySelector("#review-btn");
const promptChips = Array.from(document.querySelectorAll(".prompt-chip"));
const engineNote = document.querySelector("#engine-note");
const previewToggleButton = document.querySelector("#preview-toggle-btn");
const contentGrid = document.querySelector("#content-grid");
const previewShell = document.querySelector("#preview-shell");

const fileList = document.querySelector("#file-list");
const activityList = document.querySelector("#activity-list");
const fileTabs = document.querySelector("#file-tabs");
const templateLabel = document.querySelector("#template-label");
const editorMeta = document.querySelector("#editor-meta");
const editorFileLabel = document.querySelector("#editor-file-label");
const editorLines = document.querySelector("#editor-lines");
const editorInput = document.querySelector("#editor-input");
const editorNote = document.querySelector("#editor-note");
const cursorStatus = document.querySelector("#cursor-status");
const copyFileButton = document.querySelector("#copy-file-btn");
const downloadButton = document.querySelector("#download-btn");

const previewState = document.querySelector("#preview-state");
const previewFrame = document.querySelector("#preview-frame");
const repairButton = document.querySelector("#repair-btn");
const responsiveButton = document.querySelector("#responsive-btn");
const polishButton = document.querySelector("#polish-btn");
const resetButton = document.querySelector("#reset-btn");
const diagnosticLabel = document.querySelector("#diagnostic-label");
const diagnosticList = document.querySelector("#diagnostic-list");

function setStatus(text, stateName = "ready") {
  statusPill.textContent = text;
  statusPill.dataset.state = stateName;
}

function setPreviewState(text) {
  previewState.textContent = text;
}

function renderEngineNote(workspace) {
  const engine = workspace.engine || {
    mode: "template",
    label: "Studio mode",
    note: "Fast local generation is active.",
  };

  engineNote.dataset.mode = engine.mode || "template";
  engineNote.textContent = `${engine.label}: ${engine.note}`;
}

function initializeFromQuery() {
  const shouldOpenPreview = ["1", "true", "yes"].includes(
    String(queryParams.get("preview") || "").toLowerCase()
  );
  const promptPrefill = queryParams.get("prompt");

  if (shouldOpenPreview) {
    state.isPreviewVisible = true;
  }

  if (promptPrefill) {
    promptInput.value = promptPrefill;
  }
}

function applyPreviewVisibility() {
  previewShell.hidden = !state.isPreviewVisible;
  contentGrid.classList.toggle("preview-open", state.isPreviewVisible);
  previewToggleButton.classList.toggle("active", state.isPreviewVisible);
  previewToggleButton.textContent = state.isPreviewVisible
    ? "Hide preview"
    : "Show preview";

  if (state.isPreviewVisible) {
    refreshPreview();
    setPreviewState("Synced");
    return;
  }

  setPreviewState("Hidden");
}

function escapeInlineScript(value) {
  return value.replace(/<\/script/gi, "<\\/script");
}

function buildPreviewDocument() {
  const html = state.filesByPath["index.html"] || "";
  const css = state.filesByPath["style.css"] || "";
  const js = state.filesByPath["script.js"] || "";

  let documentMarkup = html.trim()
    ? html
    : `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Preview</title>
  </head>
  <body></body>
</html>`;

  if (css.trim()) {
    if (/<\/head>/i.test(documentMarkup)) {
      documentMarkup = documentMarkup.replace(
        /<\/head>/i,
        `<style>${css}</style>\n</head>`
      );
    } else {
      documentMarkup = `<style>${css}</style>\n${documentMarkup}`;
    }
  }

  if (js.trim()) {
    const inlineScript = `<script>${escapeInlineScript(js)}</script>`;

    if (/<\/body>/i.test(documentMarkup)) {
      documentMarkup = documentMarkup.replace(/<\/body>/i, `${inlineScript}\n</body>`);
    } else {
      documentMarkup = `${documentMarkup}\n${inlineScript}`;
    }
  }

  return documentMarkup;
}

function refreshPreview() {
  if (!state.isPreviewVisible) {
    return;
  }

  if (previewMode === "page" && state.workspace && state.workspace.previewUrl) {
    previewFrame.removeAttribute("srcdoc");
    previewFrame.src = `${state.workspace.previewUrl}?ts=${Date.now()}`;
    return;
  }

  previewFrame.removeAttribute("src");
  previewFrame.srcdoc = buildPreviewDocument();
}

function debounce(callback, delay) {
  window.clearTimeout(state.saveTimeoutId);
  state.saveTimeoutId = window.setTimeout(callback, delay);
}

async function requestJson(url, options) {
  const response = await fetch(url, options);
  const payload = await response.json();

  if (!response.ok) {
    throw new Error(payload.error || "Request failed.");
  }

  return payload;
}

function getCurrentFileContent() {
  return state.filesByPath[state.currentFile] || "";
}

function renderLineNumbers() {
  const lineCount = editorInput.value.split("\n").length;
  editorLines.textContent = Array.from({ length: lineCount }, (_, index) => index + 1).join("\n");
  editorLines.scrollTop = editorInput.scrollTop;
}

function updateCursorStatus() {
  const selectionIndex = editorInput.selectionStart;
  const beforeCursor = editorInput.value.slice(0, selectionIndex);
  const lines = beforeCursor.split("\n");
  const line = lines.length;
  const column = lines[lines.length - 1].length + 1;
  cursorStatus.textContent = `Line ${line}, Col ${column}`;
}

function renderEditorMeta() {
  const content = getCurrentFileContent();
  const lineCount = content.split("\n").length;
  editorMeta.textContent = `${lineCount} lines | ${content.length.toLocaleString()} chars`;
  editorFileLabel.textContent = state.currentFile;
}

function setCurrentFile(filePath) {
  state.currentFile = filePath;
  editorInput.value = getCurrentFileContent();
  renderLineNumbers();
  updateCursorStatus();
  renderEditorMeta();
  renderFileTabs();
  renderFileExplorer();
}

function renderFileExplorer() {
  if (!state.workspace) {
    return;
  }

  fileList.innerHTML = "";

  state.workspace.files.forEach((file) => {
    const button = document.createElement("button");
    button.className = "file-button";
    button.classList.toggle("active", file.path === state.currentFile);
    button.innerHTML = `<span>${file.path}</span><strong>${file.size} chars</strong>`;
    button.addEventListener("click", () => setCurrentFile(file.path));
    fileList.append(button);
  });
}

function renderFileTabs() {
  if (!state.workspace) {
    return;
  }

  fileTabs.innerHTML = "";

  state.workspace.files.forEach((file) => {
    const button = document.createElement("button");
    button.className = "file-tab";
    button.classList.toggle("active", file.path === state.currentFile);
    button.textContent = file.path;
    button.addEventListener("click", () => setCurrentFile(file.path));
    fileTabs.append(button);
  });
}

function renderActivity() {
  activityList.innerHTML = "";

  (state.workspace.activity || []).forEach((item) => {
    const node = document.createElement("article");
    node.className = "activity-item";
    node.innerHTML = `<strong class="activity-time">${item.time}</strong><p class="activity-message">${item.message}</p>`;
    activityList.append(node);
  });
}

function renderDiagnostics() {
  diagnosticList.innerHTML = "";
  const diagnostics = state.workspace.diagnostics || [];
  const issueCount = diagnostics.filter(
    (item) => item.title !== "Project looks clean"
  ).length;

  diagnosticLabel.textContent =
    issueCount === 0 ? "All clear" : `${issueCount} issue${issueCount === 1 ? "" : "s"}`;

  diagnostics.forEach((item) => {
    const node = document.createElement("article");
    node.className = "diagnostic-item";
    node.dataset.severity = item.severity;
    node.innerHTML = `
      <strong>${item.title}</strong>
      <span class="diagnostic-meta">${item.file} | ${item.severity}</span>
      <p class="diagnostic-detail">${item.detail}</p>
    `;
    diagnosticList.append(node);
  });
}

function renderWorkspace(workspace) {
  state.workspace = workspace;
  state.filesByPath = Object.fromEntries(
    workspace.files.map((file) => [file.path, file.content])
  );

  workspaceName.textContent = workspace.workspaceId;
  projectLabel.textContent = workspace.projectName;
  templateLabel.textContent = workspace.templateLabel;
  renderEngineNote(workspace);

  if (!state.filesByPath[state.currentFile]) {
    state.currentFile = workspace.currentFile || workspace.files[0]?.path || "index.html";
  }

  renderFileExplorer();
  renderFileTabs();
  renderActivity();
  renderDiagnostics();
  setCurrentFile(state.currentFile);
  refreshPreview();
  if (state.isPreviewVisible) {
    setPreviewState("Synced");
  }
}

async function loadWorkspace() {
  setStatus("Loading", "busy");

  try {
    const workspace = await requestJson("/api/workspace");
    renderWorkspace(workspace);
    setStatus("Ready", "ready");
    editorNote.textContent =
      workspace.generationSummary ||
      "Workspace loaded. Prompt to generate or edit directly in the code editor.";
  } catch (error) {
    setStatus("Error", "error");
    editorNote.textContent = error.message;
  }
}

async function runPrompt() {
  const prompt = promptInput.value.trim();

  if (!prompt) {
    setStatus("Prompt needed", "error");
    editorNote.textContent = "Type a prompt first, then run it.";
    return;
  }

  setStatus("Generating", "busy");
  if (state.isPreviewVisible) {
    setPreviewState("Syncing");
  }

  try {
    const workspace = await requestJson("/api/prompt", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ prompt }),
    });

    renderWorkspace(workspace);
    setStatus("Generated", "success");
    editorNote.textContent =
      workspace.generationSummary || "Workspace updated from your prompt.";
    promptInput.value = "";
  } catch (error) {
    setStatus("Error", "error");
    editorNote.textContent = error.message;
  }
}

async function runAction(action) {
  setStatus("Working", "busy");
  if (state.isPreviewVisible) {
    setPreviewState("Syncing");
  }

  try {
    const workspace = await requestJson("/api/action", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ action }),
    });

    renderWorkspace(workspace);
    setStatus("Done", "success");
    editorNote.textContent =
      workspace.generationSummary || `${action} action completed.`;
  } catch (error) {
    setStatus("Error", "error");
    editorNote.textContent = error.message;
  }
}

async function saveCurrentFile() {
  const content = editorInput.value;
  state.filesByPath[state.currentFile] = content;
  renderEditorMeta();
  refreshPreview();
  setStatus("Saving", "busy");
  if (state.isPreviewVisible) {
    setPreviewState("Syncing");
  }

  try {
    const workspace = await requestJson("/api/file", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        path: state.currentFile,
        content,
      }),
    });

    renderWorkspace(workspace);
    setStatus("Saved", "success");
    editorNote.textContent = `${state.currentFile} saved to the workspace.`;
  } catch (error) {
    setStatus("Error", "error");
    editorNote.textContent = error.message;
  }
}

async function copyCurrentFile() {
  try {
    await navigator.clipboard.writeText(getCurrentFileContent());
    setStatus("Copied", "success");
    editorNote.textContent = `${state.currentFile} copied to the clipboard.`;
  } catch (error) {
    setStatus("Copy blocked", "error");
    editorNote.textContent = "Clipboard access was blocked in this browser.";
  }
}

function triggerDownload(filename, content) {
  const blob = new Blob([content], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.append(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

function downloadWorkspaceFiles() {
  if (!state.workspace) {
    return;
  }

  state.workspace.files.forEach((file, index) => {
    window.setTimeout(() => {
      triggerDownload(file.path, file.content);
    }, 120 * index);
  });

  setStatus("Downloaded", "success");
  editorNote.textContent = "Workspace files downloaded individually.";
}

promptSubmitButton.addEventListener("click", runPrompt);
reviewButton.addEventListener("click", () => runAction("analyze"));
repairButton.addEventListener("click", () => runAction("repair"));
responsiveButton.addEventListener("click", () => runAction("responsive"));
polishButton.addEventListener("click", () => runAction("polish"));
resetButton.addEventListener("click", () => runAction("reset"));
copyFileButton.addEventListener("click", copyCurrentFile);
downloadButton.addEventListener("click", downloadWorkspaceFiles);
previewToggleButton.addEventListener("click", () => {
  state.isPreviewVisible = !state.isPreviewVisible;
  applyPreviewVisibility();
});

promptInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter" && !event.shiftKey) {
    event.preventDefault();
    runPrompt();
  }
});

promptChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    promptChips.forEach((button) => button.classList.remove("active"));
    chip.classList.add("active");
    promptInput.value = chip.dataset.prompt || "";
    runPrompt();
  });
});

editorInput.addEventListener("input", () => {
  state.filesByPath[state.currentFile] = editorInput.value;
  renderLineNumbers();
  updateCursorStatus();
  renderEditorMeta();
  refreshPreview();
  editorNote.textContent = "Editing locally. Saving to workspace...";
  if (state.isPreviewVisible) {
    setPreviewState("Live");
  }
  debounce(saveCurrentFile, 240);
});

editorInput.addEventListener("scroll", () => {
  editorLines.scrollTop = editorInput.scrollTop;
});

editorInput.addEventListener("click", updateCursorStatus);
editorInput.addEventListener("keyup", updateCursorStatus);

editorInput.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "s") {
    event.preventDefault();
    saveCurrentFile();
  }
});

initializeFromQuery();
loadWorkspace();
applyPreviewVisibility();
