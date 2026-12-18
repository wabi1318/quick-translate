import { getSelectedText, launchCommand, LaunchType } from "@raycast/api";

import { readCopiedMarkdown, type TranslationLaunchContext } from "./copied-text.js";

const TRANSLATION_COMMAND_NAME = "show-translation";

export default async function TranslateSelectedText(): Promise<void> {
  const requestId = `${Date.now()}-${Math.random()}`;
  let selectedText = "";

  try {
    selectedText = (await getSelectedText()).trim();
  } catch {
    // 文章を選んでいないときは、空のまま開いて検索欄から語句を調べられるようにする。
  }

  const copiedMarkdown = selectedText ? await readCopiedMarkdown(selectedText) : null;
  const context: TranslationLaunchContext = {
    requestId,
    sourceText: copiedMarkdown ?? selectedText,
    sourceFormat: copiedMarkdown ? "markdown" : "plain",
  };

  await launchCommand({
    name: TRANSLATION_COMMAND_NAME,
    type: LaunchType.UserInitiated,
    context,
  });
}
