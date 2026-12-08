import { Clipboard } from "@raycast/api";
import TurndownService from "turndown";
import { gfm } from "turndown-plugin-gfm";

export type SourceFormat = "markdown" | "plain";

export interface TranslationLaunchContext {
  requestId: string;
  sourceText: string;
  sourceFormat: SourceFormat;
  selectionError: string;
}

const TABLE_SEPARATOR_PATTERN = /^\|(?:\s*:?-+:?\s*\|)+$/;

const turndownService = createTurndownService();

/**
 * Returns the copied rich text as Markdown when the clipboard holds the same text as the selection.
 */
export async function readCopiedMarkdown(selectedText: string): Promise<string | null> {
  try {
    const { text, html } = await Clipboard.read();
    // 前にコピーした別の文章を翻訳しないよう、選択中の文字と同じときだけ書式付きの内容を使う。
    if (!html || !isSameTextIgnoringWhitespace(text, selectedText)) return null;
    return convertHtmlToMarkdown(html) || null;
  } catch {
    return null;
  }
}

export function convertHtmlToMarkdown(html: string): string {
  return turndownService.turndown(html).trim();
}

export function isSameTextIgnoringWhitespace(first: string, second: string): boolean {
  return removeWhitespace(first) === removeWhitespace(second);
}

function createTurndownService(): TurndownService {
  const service = new TurndownService({ headingStyle: "atx", codeBlockStyle: "fenced", bulletListMarker: "-" });
  service.use(gfm);
  // コピー元ページの装飾やスクリプトの中身が本文として翻訳に混ざらないよう、要素ごと捨てる。
  service.remove(["head", "title", "style", "script", "noscript"]);
  // 画像は代替テキストだけを残し、埋め込み画像の長い文字列を翻訳に送らない。
  service.addRule("imageAltText", {
    filter: "img",
    replacement: (_content, node) => node.getAttribute("alt") ?? "",
  });
  // セル内の段落や改行で表の行が分断されないよう、セルの中身を1行にまとめる。
  service.addRule("singleLineTableCell", {
    filter: ["th", "td"],
    replacement: (content, node) => {
      const cellText = content.replace(/\s*\n\s*/g, " ").replace(/\|/g, "\\|").trim();
      return node.previousElementSibling ? ` ${cellText} |` : `| ${cellText} |`;
    },
  });
  // 見出し行のない表はMarkdownの表にならずHTMLのまま残るため、先頭行を見出しとして扱う。
  service.addRule("tableWithAnyFirstRow", {
    filter: "table",
    replacement: (content) => `\n\n${addTableSeparator(content)}\n\n`,
  });
  return service;
}

function addTableSeparator(tableMarkdown: string): string {
  const rows = tableMarkdown.split("\n").filter((row) => row.trim() !== "");
  const [headerRow, secondRow] = rows;
  if (!headerRow || (secondRow && TABLE_SEPARATOR_PATTERN.test(secondRow))) return rows.join("\n");

  const columnCount = headerRow.split(/(?<!\\)\|/).length - 2;
  const separatorRow = `|${" --- |".repeat(Math.max(columnCount, 1))}`;
  return [headerRow, separatorRow, ...rows.slice(1)].join("\n");
}

function removeWhitespace(text: string): string {
  return text.replace(/\s+/g, "");
}
