# Zakaria AI

A local-first browser chat interface for Ollama. This public community edition is adapted from an earlier version of my personal project; it does not contain my private server configuration or the latest unreleased features.

## Features

- Dark Dutch-language chat interface with model selection and connection status.
- Browser-local history (up to 50 chats).
- Dependency-free Node.js proxy; no external AI API key required.
- Loopback-only web server by default, with request size and origin checks.

## Quick start

1. Install Node.js 22 or later and [Ollama](https://ollama.com/).
2. Start Ollama and install a model appropriate for your hardware.
3. Clone this repository and run `npm start` in its directory.
4. Open http://127.0.0.1:8080 and select an installed model.

To use a trusted remote Ollama instance, set `OLLAMA_URL` in the environment to its URL before starting. The default is `http://127.0.0.1:11434`. The browser UI remains bound to loopback. Do not expose this proxy or an unauthenticated Ollama server directly to the internet.

Windows PowerShell example for a local Ollama installation:

```powershell
$env:OLLAMA_URL = 'http://127.0.0.1:11434'
npm start
```

## Privacy and limitations

Chat history is stored in this browser's local storage, not encrypted. Messages are sent to the configured Ollama instance. This release uses non-streaming responses and has not been runtime-tested after sanitization. No private chat history, credentials, actual server addresses or logs are included. No model weights are bundled. Do not submit confidential material in public bug reports.

Feedback and reproducible bug reports are welcome. For other projects, visit [my GitHub profile](https://github.com/zakariaakkad).
