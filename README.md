# Quick Translate

Raycast command that translates selected text, adjusts its tone, and answers follow-up questions about the same text.

## Setup

1. Sign in to Claude Code with a Claude Pro or Max account by running `claude auth login` in Terminal.
2. In this folder, install its dependencies with `pnpm --ignore-workspace install`, then start it with `pnpm dev`.
3. In Raycast Root Search, find **Translate Selected Text**, open its Action Panel, choose **Configure Command**, then record a global hotkey.
4. Select text in another app, press Cmd+C, then press the hotkey. Copying first keeps headings, lists, tables, and links in the translation. Without copying, the selected text is translated as plain text. Use Root Search only to configure the hotkey; opening the command from Search may lose the selection. To ask a follow-up question, type it in the search bar and press Enter; each question appears in the list on the left.
5. To look up a word without selecting anything, press the hotkey with no text selected, type the word or text in the search bar, and press Enter. A word or short phrase is explained like a dictionary entry in Japanese; longer text is translated.

The hotkey command captures the selected text on each invocation and opens a separate conversation view with that text. When the clipboard holds the same text as the selection, its HTML is converted to Markdown so the translation keeps the same structure; a clipboard that holds other text is ignored. The conversation view retains context for follow-up questions. The extension starts the installed Claude Code CLI with Claude Haiku and checks that it is signed in with Claude Pro or Max before sending selected text. An API-key login or a Team or Enterprise plan is rejected, so the extension does not make usage-billed API requests. No API key is stored in Raycast preferences.

Translation and follow-up questions use one temporary Claude Code conversation. Its context stays in memory while the Raycast command is open and is discarded when the command closes; it is not saved in the local Claude Code session history. Selected text is sent to Anthropic through Claude Code when the command runs.

The conversation runs Claude Code without tools, MCP servers, hooks, or your Claude Code settings. The extension requires Claude Code to be installed and signed in with Claude Pro or Max.
