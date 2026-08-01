import assert from "node:assert/strict";
import { access } from "node:fs/promises";
import test from "node:test";

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("http://localhost/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the complete portfolio", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Kumbha Sai Lakshmi Tejaswini \| Full-Stack Web Developer<\/title>/i);
  assert.match(html, /Intermediate \(MPC\)/);
  assert.match(html, /AI Study Assistant/);
  assert.match(html, /InAmigos Foundation/);
  assert.match(html, /Artificial Intelligence Fundamentals/);
  assert.match(html, /mailto:kumbhasailakshmitejaswini@gmail\.com/);
  assert.match(html, /tel:\+916305324424/);
  assert.match(html, /KumbhaSaiLakshmiTejaswini_FullStackresume\.pdf/);
  assert.match(html, /tejaswini-profile\.png/);
  assert.doesNotMatch(html, /<form\b/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|react-loading-skeleton/i);
});

test("required public deployment assets exist", async () => {
  await Promise.all([
    access(new URL("../public/tejaswini-profile.png", import.meta.url)),
    access(new URL("../public/KumbhaSaiLakshmiTejaswini_FullStackresume.pdf", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});
