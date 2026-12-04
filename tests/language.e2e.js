const { test, expect } = require("@playwright/test");

async function expectNoOverflow(page) {
  const extra = await page.evaluate(() => {
    const doc = document.documentElement;
    const body = document.body;
    return Math.max(doc.scrollWidth - doc.clientWidth, body.scrollWidth - body.clientWidth);
  });
  expect(extra).toBeLessThanOrEqual(1);

  await page.evaluate(() => window.scrollTo(0, 0));
  const viewport = page.viewportSize();
  const lang = await page.locator(".lang").boundingBox();
  const gantry = await page.locator(".gantry").boundingBox();
  expect(lang).not.toBeNull();
  expect(gantry).not.toBeNull();
  expect(lang.x).toBeGreaterThanOrEqual(gantry.x - 1);
  expect(lang.y).toBeGreaterThanOrEqual(gantry.y - 1);
  expect(lang.x + lang.width).toBeLessThanOrEqual(gantry.x + gantry.width + 1);
  expect(lang.y + lang.height).toBeLessThanOrEqual(gantry.y + gantry.height + 1);
  expect(lang.x + lang.width).toBeLessThanOrEqual(viewport.width + 1);
  expect(lang.y).toBeGreaterThanOrEqual(0);
}

async function expectSingleLine(locator) {
  const box = await locator.boundingBox();
  const lineHeight = await locator.evaluate((el) => parseFloat(getComputedStyle(el).lineHeight));
  expect(box.height).toBeLessThan(lineHeight * 1.35);
}

test("switches language, updates visible copy, and remembers the choice", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("h1")).toHaveText("고속도로 번호 지도");
  await expect(page.locator("#btnZoomIn")).toHaveText("확대");
  await expect(page.locator("#btnReset")).toHaveText("전체 보기");
  await expect(page.locator(".hint")).toHaveText("전국 보기에는 큰 번호만 보이고, 확대하면 지선·순환선과 도시 이름이 더 나타나요. 목록에서 고르면 그 구간으로 확대됩니다.");
  await expect(page.locator("html")).toHaveAttribute("lang", "ko");
  await expect(page).toHaveTitle("대한민국 고속도로 번호 지도");
  await expect(page.locator("#langKo")).toHaveAttribute("aria-pressed", "true");
  await expectSingleLine(page.locator("h1"));
  await expectNoOverflow(page);

  await page.waitForFunction(() => document.querySelectorAll("#find option").length > 1);
  await page.locator("#find").selectOption({ index: 1 });
  await expect(page.locator("#panel .kicker")).toHaveText("선택한 노선");
  await expect(page.locator("#panel .name")).toHaveText("경부고속도로");
  await expect(page.locator("#panel .name-ko")).toHaveCount(0);
  await expect(page.locator("#panel .close")).toHaveText("닫기");
  await expect(page.locator("#panel .meta")).toHaveText("OSM 이름: 고속국도 경부선");
  await expect(page.locator("#find option").nth(1)).toHaveText("1 · 경부고속도로");
  await expect(page.locator("#overlay text").filter({ hasText: /^서울$/ })).toHaveCount(1);

  const beforeZoom = await page.locator("#world").getAttribute("transform");
  await page.locator("#btnZoomIn").click();
  await expect(page.locator("#world")).not.toHaveAttribute("transform", beforeZoom || "");

  await page.locator("#langEn").click();
  await expect(page.locator("h1")).toHaveText("Expressway number map");
  await expect(page.locator("#btnZoomIn")).toHaveText("Zoom in");
  await expect(page.locator("#btnZoomOut")).toHaveText("Zoom out");
  await expect(page.locator("#btnReset")).toHaveText("Show all");
  await expect(page.locator(".hint")).toContainText("The country view shows only the main numbers.");
  await expect(page.locator("details summary").first()).toHaveText("How the numbers work");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page).toHaveTitle("Numbered expressways of South Korea");
  await expect(page.locator('meta[name="description"]')).toHaveAttribute(
    "content",
    "A map of South Korea's expressways drawn the way they actually run. Choose a number or a line and that route lights up in its own color, with its name."
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", "https://han-ent.github.io/highway-map/");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://han-ent.github.io/highway-map/");
  await expect(page.locator('meta[name="twitter:url"]')).toHaveAttribute("content", "https://han-ent.github.io/highway-map/");
  await expect(page.locator(".credit a")).toHaveText("han-ent");
  await expect(page.locator(".credit a")).toHaveAttribute("href", "https://github.com/han-ent/highway-map");
  await expect(page.locator("#langEn")).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator("#panel .kicker")).toHaveText("Selected route");
  await expect(page.locator("#panel .name")).toHaveText("Gyeongbu Expressway");
  await expect(page.locator("#panel .name-ko")).toHaveText("경부고속도로");
  await expect(page.locator("#panel .close")).toHaveText("Close");
  await expect(page.locator("#panel .meta")).toHaveText("OSM name (Korean): 경부선");
  await expect(page.locator("#find option").nth(1)).toHaveText("1 · Gyeongbu Expressway (경부고속도로)");
  await expect(page.locator("#live")).toHaveText("1 Gyeongbu Expressway");
  await expect(page.locator("#overlay text").filter({ hasText: /^Seoul$/ })).toHaveCount(1);
  await expect(page.locator("#overlay text").filter({ hasText: /^Busan$/ })).toHaveCount(1);
  await expect(page.locator("#overlay text").filter({ hasText: /^서울$/ })).toHaveCount(0);
  await expect(page.locator("#find")).toHaveValue(/.+/);
  await page.locator("summary", { hasText: "Routes on this map" }).click();
  await expect(page.locator("#routeTable tr").first().locator("td").nth(1)).toHaveText("Gyeongbu Expressway (경부고속도로)");
  await expect(page.locator("#routeTable tr").first().locator("td").nth(2)).toHaveText("경부선");

  await page.locator("summary", { hasText: "How the numbers work" }).click();
  await page.locator("summary", { hasText: "Still to confirm" }).click();
  await expect(page.locator("text=North–south routes use odd numbers.")).toBeVisible();
  await expectNoOverflow(page);

  await page.reload();
  await expect(page.locator("h1")).toHaveText("Expressway number map");
  await expect(page.locator("#btnZoomIn")).toHaveText("Zoom in");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("highway-map-lang"))).toBe("en");
  await expectNoOverflow(page);

  await page.locator("#langKo").click();
  await expect(page.locator("h1")).toHaveText("고속도로 번호 지도");
  await expect(page.locator("#btnZoomIn")).toHaveText("확대");
  await expect(page.locator("details summary").first()).toHaveText("번호 붙이는 규칙");
  await page.waitForFunction(() => document.querySelectorAll("#find option").length > 1);
  await page.locator("#find").selectOption({ index: 1 });
  await expect(page.locator("#panel .name")).toHaveText("경부고속도로");
  await expect(page.locator("#panel .name-ko")).toHaveCount(0);
  await expect(page.locator("#panel .meta")).toHaveText("OSM 이름: 고속국도 경부선");
  await expect(page.locator("#find option").nth(1)).toHaveText("1 · 경부고속도로");
  await expect(page.locator("#routeTable tr").first().locator("td").nth(2)).toHaveText("고속국도 경부선");
  await expect(page.locator("#overlay text").filter({ hasText: /^서울$/ })).toHaveCount(1);
  await page.reload();
  await expect(page.locator("h1")).toHaveText("고속도로 번호 지도");
  await expect(page.locator("html")).toHaveAttribute("lang", "ko");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("highway-map-lang"))).toBe("ko");
  await expectSingleLine(page.locator("h1"));
  await expectNoOverflow(page);
});

test("?lang=en selects English and overrides a saved Korean choice", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("highway-map-lang", "ko"));
  await page.goto("/?lang=en");
  await expect(page.locator("h1")).toHaveText("Expressway number map");
  await expect(page.locator(".lead")).toContainText("Real routes, drawn on a highway sign.");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("highway-map-lang"))).toBe("en");
  await expectNoOverflow(page);

  await page.goto("/?lang=ko");
  await expect(page.locator("h1")).toHaveText("고속도로 번호 지도");
  await expect(page.locator("html")).toHaveAttribute("lang", "ko");
  await expect.poll(() => page.evaluate(() => localStorage.getItem("highway-map-lang"))).toBe("ko");
});
