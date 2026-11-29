import { expect, test } from "@playwright/test";

test("public reading pages disclose AI and show the source link", async ({ page }) => {
  for (const route of ["ask", "palm-reading", "tarot-reading", "face-reading", "vastu-consultation", "lal-kitab-reading"]) {
    await page.goto(`/${route}`);
    await expect(page.getByText("AI persona · Generated reading", { exact: true })).toBeVisible();
  }

  await expect(page.getByRole("link", { name: "Source code" })).toHaveAttribute(
    "href", "https://github.com/aman02899999/Adi-Jyotish-saas",
  );
});

test("public prices show flat AI fees and omit unsupported popularity claims", async ({ page }) => {
  await page.goto("/astrologers");
  await expect(page.locator(".expert-rate").filter({ hasText: /₹\d+\/session/ }).first()).toBeVisible();
  await expect(page.locator(".expert-rate").filter({ hasText: /\/session/ }).locator("s")).toHaveCount(0);

  await page.goto("/pricing");
  await expect(page.getByText(/most chosen/i)).toHaveCount(0);
});

test("the sitemap lists English and Hindi homepages", async ({ request }) => {
  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBe(true);
  const xml = await sitemap.text();
  expect(xml).toMatch(/<loc>[^<]+\/hi<\/loc>/);
  expect(xml).toMatch(/hreflang="en"/);
  expect(xml).toMatch(/hreflang="hi"/);
});
