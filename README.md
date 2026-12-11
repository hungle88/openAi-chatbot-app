# Astra

Astra is a compact chat interface for trying out an AI conversation without needing a key just to get started. In demo mode, it replies with a few local sample responses; add an OpenAI key to switch to live completions.

The UI is intentionally quiet: one conversation, a few starter prompts, and no setup screen between opening the app and sending a message. It works on narrow screens too.

## Run it

```bash
npm install
npm run dev
```

Without an API key, the app stays in demo mode. To try live responses, copy `.env.example` to `.env.local`, set `VITE_OPENAI_API_KEY`, and restart Vite:

```env
VITE_OPENAI_API_KEY=your_key
```

**Keep this in development only.** Vite exposes `VITE_` variables in the browser bundle. For a public deployment, send requests through a backend that stores the key server-side.

## A few implementation notes

- React and TypeScript handle the chat state and message types; Vite serves and builds the app.
- Replies render Markdown, and the message list follows new messages as they arrive.
- The local demo responses are intentionally simple—they make the interface usable without pretending to be a live model.

## Checks

```bash
npm run lint
npm run build
```
