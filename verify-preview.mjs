import assert from "node:assert/strict";
import { resolve } from "node:path";
import { chromium } from "playwright";
import { server } from "./serve-preview.mjs";

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const base = `http://127.0.0.1:${server.address().port}`;
let browser;
try {
  browser = await chromium.launch({
    executablePath: "C:/Program Files/Google/Chrome/Application/chrome.exe",
    headless: true,
  });
  const page = await browser.newPage({ viewport: { width: 1440, height: 945 } });
  const errors = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(base);
  await page.getByRole("heading", { name: "Stays" }).waitFor();
  assert.equal(await page.locator("main article").count(), 4);
  assert.equal(await page.locator("main a").count(), 1);
  assert.equal(await page.locator("main img").evaluateAll((photos) => photos.every((photo) => photo.complete && photo.naturalWidth > 0)), true);
  for (const name of ["Ninko Cabin", "Schnaus Cabin", "Kenck Cabin"]) {
    await page.getByText(name, { exact: true }).click();
    assert.equal(new URL(page.url()).pathname, "/");
  }
  await page.screenshot({ path: resolve("../a2-home.png") });
  await page.reload();
  await page.getByRole("heading", { name: "Stays" }).waitFor();
  await page.keyboard.press("Tab");
  assert.equal(await page.locator("a:focus-visible").count(), 1);
  await page.keyboard.press("Enter");
  await page.waitForURL("**/stays/rillway");
  await page.getByText("$2,400", { exact: true }).waitFor();
  await page.screenshot({ path: resolve("../a2-detail.png") });
  await page.getByRole("link", { name: "Reserve", exact: true }).click();
  await page.waitForURL("**/booking/confirmation");
  await page.getByText("This is a class demo. No booking was made.").waitFor();
  await page.getByText("$2,400", { exact: true }).waitFor();
  await page.screenshot({ path: resolve("../a2-confirmation.png") });
  await page.keyboard.press("Tab");
  assert.equal(await page.getByRole("link", { name: "Back to stays" }).evaluate((link) => link.matches(":focus-visible")), true);
  await page.keyboard.press("Enter");
  await page.waitForURL(base + "/");
  await page.goto(base + "/booking/confirmation");
  await page.getByRole("link", { name: "Back to stays" }).waitFor();
  const result = await page.request.get(base + "/storybook/index.json");
  assert.equal(result.ok(), true);
  const stories = Object.values((await result.json()).entries).filter((story) => story.title === "SD3781 A2 / Stays");
  assert.equal(stories.length, 7);
  await page.goto(base + "/storybook/iframe.html?id=sd3781-a2-stays--back-to-stays&viewMode=story");
  await page.getByRole("link", { name: "Back to stays" }).waitFor();
  assert.deepEqual(errors, []);
  console.log("Three routes, four photos, three static cards, $2,400 totals, keyboard flow, direct URL and seven Storybook stories verified.");
} finally {
  await browser?.close();
  server.close();
}
