# Quick Translate

Raycast command that translates selected text, adjusts its tone, and answers follow-up questions about the same text.

## Setup

1. Sign in to Codex CLI with a ChatGPT Plus or Pro account by running `codex login` in Terminal.
2. In this folder, install its dependencies with `pnpm --ignore-workspace install`, then start it with `pnpm dev`.
3. In Raycast Root Search, find **Translate Selected Text**, open its Action Panel, choose **Configure Command**, then record a global hotkey.
4. Select text in another app, press Cmd+C, then press the hotkey. Copying first keeps headings, lists, tables, and links in the translation. Without copying, the selected text is translated as plain text. Use Root Search only to configure the hotkey; opening the command from Search may lose the selection. To ask a follow-up question, type it in the search bar and press Enter; each question appears in the list on the left.

The hotkey command captures the selected text on each invocation and opens a separate conversation view with that text. When the clipboard holds the same text as the selection, its HTML is converted to Markdown so the translation keeps the same structure; a clipboard that holds other text is ignored. The conversation view retains context for follow-up questions. The extension starts the installed Codex CLI app-server and checks that it is signed in with ChatGPT Plus or Pro before sending selected text. An API-key login or another ChatGPT plan is rejected, so the extension does not make usage-billed Platform API requests. No API key is stored in Raycast preferences.

Translation and follow-up questions use one temporary Codex conversation. Its context stays in memory while the Raycast command is open and is discarded when the command closes; it is not saved in the local Codex conversation history. Selected text is sent to OpenAI through Codex when the command runs.

Codex app-server is marked experimental by the Codex CLI. The extension requires Codex CLI to be installed and signed in with ChatGPT Plus or Pro.
