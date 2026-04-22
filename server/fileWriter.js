const fs = require("fs");
const path = require("path");

function ensureDir(directoryPath) {
  fs.mkdirSync(directoryPath, {
    recursive: true,
  });
}

function isInside(basePath, targetPath) {
  const resolvedBase = path.resolve(basePath);
  const resolvedTarget = path.resolve(targetPath);

  return (
    resolvedTarget === resolvedBase ||
    resolvedTarget.startsWith(`${resolvedBase}${path.sep}`)
  );
}

function safeResolve(basePath, relativePath) {
  const resolvedPath = path.resolve(basePath, relativePath);

  if (!isInside(basePath, resolvedPath)) {
    throw new Error(`Unsafe path detected: ${relativePath}`);
  }

  return resolvedPath;
}

function writeFiles(basePath, files) {
  ensureDir(basePath);

  Object.entries(files).forEach(([relativePath, content]) => {
    const absolutePath = safeResolve(basePath, relativePath);
    ensureDir(path.dirname(absolutePath));
    fs.writeFileSync(absolutePath, content, "utf8");
  });
}

function readFiles(basePath, fileNames) {
  const files = {};

  fileNames.forEach((fileName) => {
    const absolutePath = safeResolve(basePath, fileName);
    files[fileName] = fs.existsSync(absolutePath)
      ? fs.readFileSync(absolutePath, "utf8")
      : "";
  });

  return files;
}

function writeJson(filePath, value) {
  ensureDir(path.dirname(filePath));
  fs.writeFileSync(filePath, JSON.stringify(value, null, 2), "utf8");
}

function readJson(filePath, fallback) {
  if (!fs.existsSync(filePath)) {
    return fallback;
  }

  try {
    return JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    return fallback;
  }
}

module.exports = {
  ensureDir,
  safeResolve,
  writeFiles,
  readFiles,
  writeJson,
  readJson,
};
