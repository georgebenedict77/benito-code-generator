const OPENAI_ENDPOINT = "https://api.openai.com/v1/responses";
const DEFAULT_MODEL = process.env.OPENAI_MODEL || "gpt-5.1";

function slugify(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 40) || "benito-project";
}

function getOpenAiApiKey() {
  return String(process.env.OPENAI_API_KEY || "").trim();
}

function isOpenAiConfigured() {
  return Boolean(getOpenAiApiKey());
}

function getGeneratorRuntime() {
  if (!isOpenAiConfigured()) {
    return {
      mode: "template",
      active: false,
      label: "Studio mode",
      note: "Fast local generation is active.",
      model: null,
    };
  }

  return {
    mode: "openai",
    active: true,
    label: "AI mode",
    note: `Model-powered generation is active with ${DEFAULT_MODEL}.`,
    model: DEFAULT_MODEL,
  };
}

function buildFilesSnapshot(record) {
  const files = record && record.files ? record.files : {};

  return ["index.html", "style.css", "script.js"].map((fileName) => ({
    path: fileName,
    content: files[fileName] || "",
  }));
}

function buildProjectSchema() {
  return {
    type: "object",
    additionalProperties: false,
    properties: {
      projectName: {
        type: "string",
      },
      templateLabel: {
        type: "string",
      },
      summary: {
        type: "string",
      },
      files: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            path: {
              type: "string",
              enum: ["index.html", "style.css", "script.js"],
            },
            content: {
              type: "string",
            },
          },
          required: ["path", "content"],
        },
      },
    },
    required: ["projectName", "templateLabel", "summary", "files"],
  };
}

function buildReviewSchema() {
  return {
    type: "object",
    additionalProperties: false,
    properties: {
      summary: {
        type: "string",
      },
      diagnostics: {
        type: "array",
        items: {
          type: "object",
          additionalProperties: false,
          properties: {
            severity: {
              type: "string",
              enum: ["high", "medium", "low"],
            },
            file: {
              type: "string",
            },
            title: {
              type: "string",
            },
            detail: {
              type: "string",
            },
          },
          required: ["severity", "file", "title", "detail"],
        },
      },
    },
    required: ["summary", "diagnostics"],
  };
}

function buildGenerationInstruction(intent) {
  const modifier =
    intent === "repair"
      ? "Repair broken or weak parts of the current project without flattening it into a generic template."
      : intent === "responsive"
        ? "Improve the existing project for responsive behavior while preserving its identity."
        : intent === "polish"
          ? "Polish the existing project and improve hierarchy, spacing, style, and interaction without making it look generic."
          : "Generate or update the project directly from the user's prompt.";

  return [
    "You are the real generation engine behind Benito Code Generator.",
    "Return structured JSON only, matching the supplied schema exactly.",
    "Build a distinct frontend result that feels specific to the user's prompt, not like one repeated starter.",
    "Vary page structure, section order, visual direction, color use, and layout based on the prompt.",
    "Respect requested colors, industries, tone, and explicitly requested sections.",
    "Only output browser-ready files: index.html, style.css, and script.js.",
    "Do not require a bundler, package install, or server framework inside the generated workspace.",
    "Keep HTML, CSS, and JavaScript valid and internally consistent.",
    modifier,
  ].join(" ");
}

function buildReviewInstruction() {
  return [
    "You are reviewing a small frontend workspace for Benito Code Generator.",
    "Return structured JSON only, matching the supplied schema exactly.",
    "Focus on concrete bugs, UX problems, invalid assumptions, responsiveness issues, accessibility misses, or structure risks.",
    "Do not invent errors if the current project is clean.",
  ].join(" ");
}

function buildPromptContext(prompt, record, intent) {
  const snapshot = {
    currentPrompt: prompt,
    lastPrompt: record.lastPrompt || "",
    currentProjectName: record.projectName || "",
    currentTemplateLabel: record.templateLabel || "",
    intent,
    files: buildFilesSnapshot(record),
  };

  return JSON.stringify(snapshot, null, 2);
}

function extractResponseText(payload) {
  if (typeof payload.output_text === "string" && payload.output_text.trim()) {
    return payload.output_text;
  }

  if (!Array.isArray(payload.output)) {
    return "";
  }

  for (const item of payload.output) {
    if (!Array.isArray(item.content)) {
      continue;
    }

    for (const contentItem of item.content) {
      if (typeof contentItem.text === "string" && contentItem.text.trim()) {
        return contentItem.text;
      }
    }
  }

  return "";
}

function normalizeProjectResponse(parsed) {
  const fileMap = {
    "index.html": "",
    "style.css": "",
    "script.js": "",
  };

  (parsed.files || []).forEach((file) => {
    if (!file || !file.path || !Object.prototype.hasOwnProperty.call(fileMap, file.path)) {
      return;
    }

    fileMap[file.path] = String(file.content || "");
  });

  return {
    projectName: slugify(parsed.projectName || parsed.templateLabel || "benito-project"),
    templateLabel: String(parsed.templateLabel || "AI Workspace"),
    summary: String(parsed.summary || "Workspace updated by OpenAI."),
    files: fileMap,
  };
}

function normalizeReviewResponse(parsed) {
  const diagnostics = Array.isArray(parsed.diagnostics) ? parsed.diagnostics : [];

  return {
    summary: String(parsed.summary || "Review completed."),
    diagnostics: diagnostics.map((item) => ({
      severity: item && item.severity ? item.severity : "low",
      file: item && item.file ? item.file : "workspace",
      title: item && item.title ? item.title : "General note",
      detail: item && item.detail ? item.detail : "No detail provided.",
    })),
  };
}

async function createStructuredResponse({ schemaName, schema, instruction, prompt, record, intent }) {
  const response = await fetch(OPENAI_ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getOpenAiApiKey()}`,
    },
    body: JSON.stringify({
      model: DEFAULT_MODEL,
      input: [
        {
          role: "system",
          content: instruction,
        },
        {
          role: "user",
          content: buildPromptContext(prompt, record, intent),
        },
      ],
      text: {
        format: {
          type: "json_schema",
          name: schemaName,
          strict: true,
          schema,
        },
      },
    }),
  });

  const payload = await response.json();

  if (!response.ok) {
    const apiMessage =
      payload && payload.error && payload.error.message
        ? payload.error.message
        : "OpenAI request failed.";
    throw new Error(apiMessage);
  }

  const outputText = extractResponseText(payload);

  if (!outputText) {
    throw new Error("OpenAI response did not contain structured output text.");
  }

  return JSON.parse(outputText);
}

async function generateProjectWithOpenAi({ prompt, record, intent }) {
  if (!isOpenAiConfigured()) {
    return null;
  }

  const parsed = await createStructuredResponse({
    schemaName: "benito_workspace_files",
    schema: buildProjectSchema(),
    instruction: buildGenerationInstruction(intent),
    prompt,
    record,
    intent,
  });

  return normalizeProjectResponse(parsed);
}

async function reviewProjectWithOpenAi({ prompt, record }) {
  if (!isOpenAiConfigured()) {
    return null;
  }

  const parsed = await createStructuredResponse({
    schemaName: "benito_workspace_review",
    schema: buildReviewSchema(),
    instruction: buildReviewInstruction(),
    prompt,
    record,
    intent: "analyze",
  });

  return normalizeReviewResponse(parsed);
}

module.exports = {
  getGeneratorRuntime,
  isOpenAiConfigured,
  generateProjectWithOpenAi,
  reviewProjectWithOpenAi,
};
