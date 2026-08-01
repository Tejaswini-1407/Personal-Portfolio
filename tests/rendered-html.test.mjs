import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

test("portfolio contains every required production section and contact destination", async () => {
  const [portfolio, layout] = await Promise.all([
    readFile(new URL("../app/portfolio.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
  ]);

  for (const value of [
    "Intermediate (MPC)", "AI Study Assistant", "InAmigos Foundation",
    "Artificial Intelligence Fundamentals", "mailto:kumbhasailakshmitejaswini@gmail.com",
    "tel:+916305324424", "KumbhaSaiLakshmiTejaswini_FullStackresume.pdf",
    "tejaswini-profile.png",
  ]) assert.ok(portfolio.includes(value), `Missing required content: ${value}`);

  assert.doesNotMatch(portfolio, /<form\b/i);
  assert.match(layout, /VERCEL_PROJECT_PRODUCTION_URL/);
  assert.match(layout, /\/og\.png/);
});

test("required public deployment assets exist", async () => {
  await Promise.all([
    access(new URL("../public/tejaswini-profile.png", import.meta.url)),
    access(new URL("../public/KumbhaSaiLakshmiTejaswini_FullStackresume.pdf", import.meta.url)),
    access(new URL("../public/og.png", import.meta.url)),
  ]);
});
