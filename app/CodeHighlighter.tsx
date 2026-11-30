import "server-only";

import fs from "fs";
import path from "path";
import { codeToHtml } from "shiki";

export default async function CodeHighlighter({ projectId, lang }: { projectId: string; lang: "ts" | "py" }) {
  const extension = lang === "ts" ? "ts" : "py";
  const filePath = path.join(process.cwd(), "Code", projectId, `code.${extension}`);

  let rawCode = "";
  try {
    // Synchronne czytanie pliku
    rawCode = fs.readFileSync(filePath, "utf-8");
  } catch {
    rawCode = "// Nie znaleziono pliku";
  }

  const highlightedHtml = await codeToHtml(rawCode, {
    lang: lang === "ts" ? "typescript" : "python",
    theme: "vsc-dark-plus",
  });

  return (
    <div
      className="p-4 overflow-x-auto text-sm font-mono [&>pre]:!bg-transparent"
      dangerouslySetInnerHTML={{ __html: highlightedHtml }}
    />
  );
}