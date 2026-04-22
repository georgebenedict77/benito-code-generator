const path = require("path");
const {
  STARTER_PROMPT,
  bundleFromFiles,
  resolvePromptIntent,
  mergePrompt,
  createProjectFromPrompt,
  improveBundle,
  analyzeBundle,
} = require("./ai");
const {
  getGeneratorRuntime,
  generateProjectWithOpenAi,
  reviewProjectWithOpenAi,
} = require("./openaiClient");
const {
  ensureDir,
  safeResolve,
  writeFiles,
  readFiles,
  writeJson,
  readJson,
} = require("./fileWriter");

const WORKSPACES_ROOT = path.join(process.cwd(), "workspaces");
const FILE_NAMES = ["index.html", "style.css", "script.js"];

function getWorkspaceDirectory(workspaceId) {
  return path.join(WORKSPACES_ROOT, workspaceId);
}

function getMetadataPath(workspaceId) {
  return path.join(getWorkspaceDirectory(workspaceId), "workspace.json");
}

function getTimestamp() {
  return new Date().toLocaleTimeString([], {
    hour: "numeric",
    minute: "2-digit",
  });
}

function appendActivity(metadata, message) {
  const currentTime = getTimestamp();
  const existingActivity = metadata.activity || [];
  const latest = existingActivity[0];

  if (latest && latest.message === message) {
    latest.time = currentTime;
    metadata.activity = existingActivity.slice(0, 20);
    return;
  }

  const nextActivity = [
    {
      time: currentTime,
      message,
    },
    ...existingActivity,
  ];

  metadata.activity = nextActivity.slice(0, 20);
}

function normalizeGenerationSummary(summary) {
  const message = String(summary || "").trim();

  if (!message) {
    return "";
  }

  if (
    message.includes("OPENAI_API_KEY") ||
    message.includes("Fallback local generator used")
  ) {
    return "Fresh draft generated in local studio mode.";
  }

  if (message.startsWith("Fallback ")) {
    return "Draft updated in local studio mode.";
  }

  return message;
}

function writeWorkspaceRecord(workspaceId, record) {
  const workspaceDir = getWorkspaceDirectory(workspaceId);
  ensureDir(workspaceDir);
  writeFiles(workspaceDir, record.files);

  const metadata = {
    workspaceId,
    projectName: record.projectName,
    templateLabel: record.templateLabel,
    lastPrompt: record.lastPrompt,
    currentFile: record.currentFile || "index.html",
    updatedAt: new Date().toISOString(),
    activity: record.activity || [],
    generationSummary: normalizeGenerationSummary(record.generationSummary),
    lastEngineMode: record.lastEngineMode || "template",
  };

  writeJson(getMetadataPath(workspaceId), metadata);
}

function readWorkspaceRecord(workspaceId) {
  ensureWorkspace(workspaceId);

  const workspaceDir = getWorkspaceDirectory(workspaceId);
  const metadata = readJson(getMetadataPath(workspaceId), null);
  const files = readFiles(workspaceDir, FILE_NAMES);

  return {
    workspaceId,
    projectName: metadata.projectName,
    templateLabel: metadata.templateLabel,
    lastPrompt: metadata.lastPrompt,
    currentFile: metadata.currentFile || "index.html",
    updatedAt: metadata.updatedAt,
    activity: metadata.activity || [],
    generationSummary: normalizeGenerationSummary(metadata.generationSummary),
    lastEngineMode: metadata.lastEngineMode || "template",
    files,
  };
}

function buildWorkspaceState(record, diagnosticsOverride) {
  const bundle = bundleFromFiles(record.files);
  const diagnostics = diagnosticsOverride || analyzeBundle(bundle);
  const engine = getGeneratorRuntime();

  return {
    workspaceId: record.workspaceId,
    projectName: record.projectName,
    templateLabel: record.templateLabel,
    currentFile: record.currentFile || "index.html",
    lastPrompt: record.lastPrompt,
    updatedAt: record.updatedAt,
    files: FILE_NAMES.map((fileName) => ({
      path: fileName,
      content: record.files[fileName] || "",
      size: (record.files[fileName] || "").length,
    })),
    diagnostics,
    activity: record.activity || [],
    previewUrl: `/preview/${record.workspaceId}`,
    generationSummary: normalizeGenerationSummary(record.generationSummary),
    engine,
    lastEngineMode: record.lastEngineMode || "template",
  };
}

function ensureWorkspace(workspaceId) {
  const workspaceDir = getWorkspaceDirectory(workspaceId);
  const metadataPath = getMetadataPath(workspaceId);
  ensureDir(workspaceDir);

  if (pathExists(metadataPath)) {
    return;
  }

  const starterProject = createProjectFromPrompt(STARTER_PROMPT);
  const record = {
    workspaceId,
    projectName: starterProject.projectName,
    templateLabel: starterProject.templateLabel,
    lastPrompt: STARTER_PROMPT,
    currentFile: "index.html",
    files: starterProject.files,
    activity: [],
  };

  appendActivity(record, "Workspace seeded from the starter prompt.");
  writeWorkspaceRecord(workspaceId, record);
}

function pathExists(filePath) {
  try {
    safeResolve(process.cwd(), path.relative(process.cwd(), filePath));
    return require("fs").existsSync(filePath);
  } catch (error) {
    return false;
  }
}

function getWorkspaceState(workspaceId) {
  return buildWorkspaceState(readWorkspaceRecord(workspaceId));
}

function getWorkspaceBundle(workspaceId) {
  const record = readWorkspaceRecord(workspaceId);
  return bundleFromFiles(record.files);
}

async function applyAiGeneration(record, prompt, intent) {
  const project = await generateProjectWithOpenAi({
    prompt,
    record,
    intent,
  });

  if (!project) {
    return null;
  }

  return {
    projectName: project.projectName,
    templateLabel: project.templateLabel,
    files: project.files,
    generationSummary: project.summary,
    engineMode: "openai",
  };
}

async function applyPrompt(workspaceId, prompt) {
  const record = readWorkspaceRecord(workspaceId);
  const intent = resolvePromptIntent(prompt);

  if (intent === "analyze") {
    const aiReview = await reviewProjectWithOpenAi({
      prompt,
      record,
    });

    appendActivity(
      record,
      aiReview
        ? `OpenAI reviewed workspace from prompt: "${prompt}"`
        : `Reviewed workspace from prompt: "${prompt}"`
    );
    record.generationSummary = aiReview ? aiReview.summary : record.generationSummary;
    record.lastEngineMode = aiReview ? "openai" : "template";
    writeWorkspaceRecord(workspaceId, record);
    return buildWorkspaceState(readWorkspaceRecord(workspaceId), aiReview ? aiReview.diagnostics : null);
  }

  if (intent === "repair" || intent === "responsive" || intent === "polish") {
    const aiProject = await applyAiGeneration(record, prompt, intent);

    if (aiProject) {
      record.projectName = aiProject.projectName;
      record.templateLabel = aiProject.templateLabel;
      record.files = aiProject.files;
      record.currentFile = "index.html";
      record.generationSummary = aiProject.generationSummary;
      record.lastEngineMode = aiProject.engineMode;
      appendActivity(record, `OpenAI applied ${intent} improvements from prompt: "${prompt}"`);
      writeWorkspaceRecord(workspaceId, record);
      return getWorkspaceState(workspaceId);
    }

    const improvedBundle = improveBundle(bundleFromFiles(record.files), intent);
    record.files = {
      "index.html": improvedBundle.html,
      "style.css": improvedBundle.css,
      "script.js": improvedBundle.js,
    };
    record.currentFile = "index.html";
    record.generationSummary = "Draft updated in local studio mode.";
    record.lastEngineMode = "template";
    appendActivity(record, `Applied ${intent} improvements from prompt: "${prompt}"`);
    writeWorkspaceRecord(workspaceId, record);
    return getWorkspaceState(workspaceId);
  }

  const aiProject = await applyAiGeneration(record, prompt, intent);

  if (aiProject) {
    const nextRecord = {
      workspaceId,
      projectName: aiProject.projectName,
      templateLabel: aiProject.templateLabel,
      lastPrompt: prompt,
      currentFile: "index.html",
      files: aiProject.files,
      activity: record.activity || [],
      generationSummary: aiProject.generationSummary,
      lastEngineMode: aiProject.engineMode,
    };

    appendActivity(nextRecord, `OpenAI generated workspace from prompt: "${prompt}"`);
    writeWorkspaceRecord(workspaceId, nextRecord);
    return getWorkspaceState(workspaceId);
  }

  const effectivePrompt = mergePrompt(record.lastPrompt, prompt);
  const project = createProjectFromPrompt(effectivePrompt);
  const nextRecord = {
    workspaceId,
    projectName: project.projectName,
    templateLabel: project.templateLabel,
    lastPrompt: effectivePrompt,
    currentFile: "index.html",
    files: project.files,
    activity: record.activity || [],
    generationSummary: "Fresh draft generated in local studio mode.",
    lastEngineMode: "template",
  };

  appendActivity(nextRecord, `Generated workspace from prompt: "${prompt}"`);
  writeWorkspaceRecord(workspaceId, nextRecord);
  return getWorkspaceState(workspaceId);
}

function updateFile(workspaceId, filePath, content) {
  const record = readWorkspaceRecord(workspaceId);

  if (!FILE_NAMES.includes(filePath)) {
    throw new Error(`Unsupported file: ${filePath}`);
  }

  record.files[filePath] = content;
  record.currentFile = filePath;
  record.lastEngineMode = record.lastEngineMode || "template";
  appendActivity(record, `Updated ${filePath} from the editor.`);
  writeWorkspaceRecord(workspaceId, record);
  return getWorkspaceState(workspaceId);
}

async function runAction(workspaceId, action) {
  const record = readWorkspaceRecord(workspaceId);

  if (action === "analyze") {
    const aiReview = await reviewProjectWithOpenAi({
      prompt: "Review the current workspace and return the strongest issues or improvement suggestions.",
      record,
    });

    appendActivity(record, aiReview ? "OpenAI ran project review." : "Ran project review.");
    record.generationSummary = aiReview ? aiReview.summary : record.generationSummary;
    record.lastEngineMode = aiReview ? "openai" : record.lastEngineMode;
    writeWorkspaceRecord(workspaceId, record);
    return buildWorkspaceState(readWorkspaceRecord(workspaceId), aiReview ? aiReview.diagnostics : null);
  }

  if (action === "reset") {
    const starter = createProjectFromPrompt(STARTER_PROMPT);
    const nextRecord = {
      workspaceId,
      projectName: starter.projectName,
      templateLabel: starter.templateLabel,
      lastPrompt: STARTER_PROMPT,
      currentFile: "index.html",
      files: starter.files,
      activity: [],
      generationSummary: "Workspace reset to the premium starter showcase.",
      lastEngineMode: "template",
    };

    appendActivity(nextRecord, "Reset workspace to the premium starter showcase.");
    writeWorkspaceRecord(workspaceId, nextRecord);
    return getWorkspaceState(workspaceId);
  }

  const normalizedAction =
    action === "repair" || action === "responsive" || action === "polish"
      ? action
      : "repair";

  const aiProject = await applyAiGeneration(
    record,
    `Apply a ${normalizedAction} pass to the current project while preserving the user's style.`,
    normalizedAction
  );

  if (aiProject) {
    record.projectName = aiProject.projectName;
    record.templateLabel = aiProject.templateLabel;
    record.files = aiProject.files;
    record.currentFile = "index.html";
    record.generationSummary = aiProject.generationSummary;
    record.lastEngineMode = aiProject.engineMode;
    appendActivity(record, `OpenAI ran ${normalizedAction} action.`);
    writeWorkspaceRecord(workspaceId, record);
    return getWorkspaceState(workspaceId);
  }

  const improvedBundle = improveBundle(bundleFromFiles(record.files), normalizedAction);
  record.files = {
    "index.html": improvedBundle.html,
    "style.css": improvedBundle.css,
    "script.js": improvedBundle.js,
  };
  record.currentFile = "index.html";
  record.generationSummary = "Draft updated in local studio mode.";
  record.lastEngineMode = "template";
  appendActivity(record, `Ran ${normalizedAction} action.`);
  writeWorkspaceRecord(workspaceId, record);
  return getWorkspaceState(workspaceId);
}

module.exports = {
  ensureWorkspace,
  getWorkspaceState,
  getWorkspaceBundle,
  applyPrompt,
  updateFile,
  runAction,
};
