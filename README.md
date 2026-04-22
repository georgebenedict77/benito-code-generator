# Benito Code Generator

Benito Code Generator is a simple prompt-to-website workspace. A user describes the website they want, the app generates editable `index.html`, `style.css`, and `script.js` files, and the user can open a live preview only when they want to inspect the result.

## Highlights

- Prompt-based website generation
- Built-in code editor with line numbers
- Optional half-screen live preview
- Project checks and activity history
- Copy and download actions
- Local Studio mode for fast offline generation
- Optional OpenAI mode for model-powered generation and review

## Run Locally

```bash
node server.js
```

Then open:

```text
http://localhost:3000
```

If `3000` is busy, the server will try the next local port.

## OpenAI Mode

The app works without an API key in Studio mode. To enable model-powered generation, set your API key before starting the server:

```powershell
$env:OPENAI_API_KEY="your_api_key_here"
$env:OPENAI_MODEL="gpt-5.1"
node server.js
```

## Project Structure

```text
BENJOJI_BUILD AI/
|-- public/
|   |-- index.html
|   |-- app.css
|   `-- app.js
|-- server/
|   |-- ai.js
|   |-- fileWriter.js
|   |-- openaiClient.js
|   |-- previewServer.js
|   `-- workspaceManager.js
|-- workspaces/
|   `-- project-001/
|-- package.json
`-- server.js
```

## Current Demo

The included workspace is a premium creative agency starter in black, gold, and deep red. It is ready to show as a demo while still allowing new prompts to generate different website styles.
