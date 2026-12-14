import type { NoteStore } from "./desk-notes";

// Insert-only. Visitors never need access to the inbox or its other rows.
export function notionInbox(
  token = process.env.NOTION_TOKEN?.trim(),
  source = process.env.NOTION_DATA_SOURCE_ID?.trim(),
): Pick<NoteStore, "add"> | null {
  if (!token || !source) return null;
  const text = (content: string) => ({ type: "text", text: { content } });
  return {
    async add(note) {
      const response = await fetch("https://api.notion.com/v1/pages", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Notion-Version": "2026-12-01",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          parent: { type: "data_source_id", data_source_id: source },
          properties: {
            Note: { title: [text(note.message)] },
            From: { rich_text: note.from ? [text(note.from)] : [] },
            Received: { date: { start: note.at } },
          },
        }),
        cache: "no-store",
        signal: AbortSignal.timeout(8000),
      });
      if (!response.ok) throw new Error(`Notion returned ${response.status}`);
      const page = await response.json();
      if (page?.object !== "page" || !page.id) throw new Error("Missing Notion receipt");
    },
  };
}
