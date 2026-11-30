# TrueNAS AI — by Zakaria Akkad

A local-first AI chat interface for a TrueNAS-hosted inference service. The public community edition is adapted from an earlier version of my personal project. TrueNAS is the deployment platform; the included implementation uses the Ollama-compatible API for model inference. This is an independent project, not an official TrueNAS application or a new trained model.

## Architecture

```text
Browser → local Node.js web interface → private TrueNAS AI backend → installed language model
```

The interface features a dark theme, model selection, connection status and browser-local chat history (up to 50 chats). The public edition uses non-streaming responses and does not include private infrastructure, model weights, or the latest unreleased features.

## Installation: step by step

### 1. Prepare TrueNAS

- Back up your existing app configuration and select persistent storage for AI models.
- Install a supported inference app through the TrueNAS Apps interface. This client specifically expects Ollama-compatible /api/tags and /api/chat endpoints.
- Allocate RAM and GPU resources appropriate for the selected model. Start with a small model and increase only after measuring memory use.
- Keep the backend accessible only on your trusted LAN or private VPN. Do not expose it directly to the internet.
- Confirm the backend is started and a model is installed. Use the backend's own supported model management interface.

### 2. Install the client

Install Git and Node.js 22 or later on your computer. Open a terminal:

```sh
git clone https://github.com/zakariaakkad/zakaria-ai.git
cd zakaria-ai
node --version
```

The client has no third-party npm dependencies.

### 3. Connect to the AI server

Use your own private server URL, not the illustrative documentation address below. Set the environment variable in the same terminal from which you start the app.

Windows PowerShell:

```powershell
$env:OLLAMA_URL = 'http://192.0.2.10:11434'
npm start
```

Linux/macOS:

```sh
OLLAMA_URL=http://192.0.2.10:11434 npm start
```

192.0.2.10 is a reserved documentation example and must be replaced with your actual endpoint. For a backend running on the same machine, the default is http://127.0.0.1:11434. Set PORT if the client port 8080 is already occupied. The browser client binds only to 127.0.0.1.

### 4. Verify the installation

Open http://127.0.0.1:8080. Confirm that the status shows a connection, select an installed model and send a simple non-sensitive test prompt. In a separate terminal, check the client model endpoint:

```sh
curl -fsS http://127.0.0.1:8080/api/models
```

On Windows use curl.exe. Confirm a response appears and that the browser history is saved. Restart the client and confirm the model list loads again. This is a verification checklist, not a claim that the current community build has passed runtime testing.

## Troubleshooting

| Symptom | Diagnostic and resolution |
| --- | --- |
| Browser cannot connect | Verify npm start is running; inspect terminal errors and use the exact localhost port. |
| Address already in use | Set PORT to an unused port, restart, and open the matching URL. |
| Backend offline / HTTP 502 | Check the backend app status, configured URL, network connectivity and firewall. Do not open public ports to fix a LAN issue. |
| No models | Install a model through the backend; verify /api/tags returns a non-empty models array. |
| Model fails or is very slow | Review backend logs, available RAM/VRAM, context length and model size. Try a smaller model. |
| 403 Invalid host/origin | Use the loopback browser URL; the application rejects unrelated origins and hostnames. |
| Chat history missing | Check browser storage, private browsing and site-data settings. History is local to the origin and browser. |
| No streaming | Expected in this public release. Streaming is not implemented in the currently published UI. |

## Privacy, updates and rollback

Chat history is stored unencrypted in the browser's local storage. Messages are sent to the configured backend. Do not enter sensitive data into shared or untrusted deployments. No actual server IP, API keys, model weights, private chats or logs are included. Back up your project directory and settings before updates; review changes before pulling and revert to a known working commit if necessary. Do not publish private app exports, environment files or screenshots containing identifiers.

## Screenshots and verification status

Original screenshots are not included until a real capture has been reviewed and anonymized. The current public source is an earlier community edition and has not been runtime-tested after sanitization. No fake live dashboard or generated screenshot is used.

## References

- [TrueNAS documentation](https://www.truenas.com/docs/)
- [Ollama documentation — inference backend](https://docs.ollama.com/)
- [Node.js](https://nodejs.org/)
- [Project portfolio](https://github.com/zakariaakkad)

Contributions and reproducible bug reports are welcome. Remove credentials, private addresses and personal messages before sharing diagnostics.
