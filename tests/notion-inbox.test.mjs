import assert from "node:assert/strict";
import test from "node:test";
import { notionInbox } from "../src/lib/notion-inbox.ts";

const source = "11111111-1111-4111-8111-111111111111";
const note = { id: "example", message: "Great desk!\n☕", from: "Alex", at: "2026-12-15T06:02:10.000Z" };

test("incomplete configuration doesn't send notes", () => {
  assert.equal(notionInbox("", source), null);
  assert.equal(notionInbox("test", ""), null);
});

test("only the message, sender and timestamp go to the configured inbox", async (t) => {
  const api = t.mock.method(globalThis, "fetch", async () => Response.json({ object: "page", id: "saved" }));
  const inbox = notionInbox("test", source);
  await inbox.add(note);
  await inbox.add({ ...note, from: "" });
  const [url, request] = api.mock.calls[0].arguments;
  assert.equal(url, "https://api.notion.com/v1/pages");
  assert.equal(request.method, "POST");
  assert.equal(request.headers.Authorization, "Bearer test");
  const { parent, properties } = JSON.parse(request.body);
  assert.equal(parent.data_source_id, source);
  assert.deepEqual(Object.keys(properties).sort(), ["From", "Note", "Received"]);
  assert.equal(properties.Note.title[0].text.content, note.message);
  assert.equal(properties.From.rich_text[0].text.content, "Alex");
  assert.equal(properties.Received.date.start, note.at);
  assert.equal(JSON.parse(api.mock.calls[1].arguments[1].body).properties.From.rich_text.length, 0);
});

test("a rejection or a response without a created page is never a receipt", async (t) => {
  const api = t.mock.method(globalThis, "fetch", async () => Response.json({}, {status: 403}));
  const inbox = notionInbox("test", source);
  await assert.rejects(inbox.add(note));
  api.mock.mockImplementation(async () => Response.json({ object: "page" }));
  await assert.rejects(inbox.add(note));
  api.mock.mockImplementation(async () => { throw new Error("offline"); });
  await assert.rejects(inbox.add(note));
});
