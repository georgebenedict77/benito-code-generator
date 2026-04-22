function renderPreviewDocument(bundle) {
  const previewStyleId = "benito-preview-style";
  const previewScriptId = "benito-preview-script";
  const cleanHtml = bundle.html
    .replace(/<link[^>]+href=["']\.\/style\.css["'][^>]*>/i, "")
    .replace(
      /<script[^>]+src=["']\.\/script\.js["'][^>]*><\/script>/i,
      `<script id="${previewScriptId}">${bundle.js}<\/script>`
    );

  let document = cleanHtml;

  if (!new RegExp(`<style[^>]+id=["']${previewStyleId}["']`).test(document)) {
    document = document.replace(
      "</head>",
      `<style id="${previewStyleId}">${bundle.css}</style></head>`
    );
  }

  if (!new RegExp(`<script[^>]+id=["']${previewScriptId}["']`).test(document)) {
    document = document.replace(
      "</body>",
      `<script id="${previewScriptId}">${bundle.js}<\/script></body>`
    );
  }

  return document;
}

module.exports = {
  renderPreviewDocument,
};
