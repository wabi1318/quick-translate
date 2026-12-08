import { getSelectedText, launchCommand, LaunchType } from "@raycast/api";

import { readCopiedMarkdown, type TranslationLaunchContext } from "./copied-text.js";

const TRANSLATION_COMMAND_NAME = "show-translation";
const SELECTION_ERROR_MESSAGE =
  "Select text in another app and run Quick Translate with its hotkey. If you open it from Raycast Search, the selection may not be available.";

export default async function TranslateSelectedText(): Promise<void> {
  const requestId = `${Date.now()}-${Math.random()}`;
  let selectedText = "";
  let selectionError = "";

  try {
    selectedText = (await getSelectedText()).trim();
    if (!selectedText) selectionError = SELECTION_ERROR_MESSAGE;
  } catch {
    selectionError = SELECTION_ERROR_MESSAGE;
  }

  const copiedMarkdown = selectedText ? await readCopiedMarkdown(selectedText) : null;
  const context: TranslationLaunchContext = {
    requestId,
    sourceText: copiedMarkdown ?? selectedText,
    sourceFormat: copiedMarkdown ? "markdown" : "plain",
    selectionError,
  };

  await launchCommand({
    name: TRANSLATION_COMMAND_NAME,
    type: LaunchType.UserInitiated,
    context,
  });
}
