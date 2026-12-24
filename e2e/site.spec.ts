import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

function collectProblems(page: Page) {
  const problems: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") problems.push(message.text());
  });
  page.on("pageerror", (error) => problems.push(error.message));
  return problems;
}

test("home page renders with no console error or policy violation", async ({ page }) => {
  const problems = collectProblems(page);
  await page.addInitScript(() => {
    document.addEventListener("securitypolicyviolation", (event) => {
      console.error(`CSP violation: ${event.violatedDirective} ${event.blockedURI}`);
    });
  });
  const response = await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Abner Bittencourt Rocha");
  await page.getByRole("tab", { name: "Data" }).click();
  await page.waitForLoadState("networkidle");
  expect(problems).toEqual([]);
  const policy = response?.headers()["content-security-policy"] ?? "";
  expect(policy).toContain("script-src 'self'");
  expect(policy).toContain("style-src 'self'");
  expect(policy).toContain("connect-src 'self'");
  expect(response?.headers()["strict-transport-security"]).toBe("max-age=31536000");
  expect(policy).not.toContain("unsafe-inline");
});

test("hashed assets are immutable and pages are revalidated", async ({ page, request }) => {
  await page.goto("/");
  const script = await page.locator("script[type=module]").getAttribute("src");
  const asset = await request.get(script ?? "");
  expect(asset.headers()["cache-control"]).toContain("immutable");
  const home = await request.get("/");
  expect(home.headers()["cache-control"]).not.toContain("immutable");
});

test("each navigation link reaches its section", async ({ page }) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Sections" });
  for (const [name, id] of [
    ["About", "about"],
    ["Experience", "experience"],
    ["Open source", "open-source"],
    ["Contact", "contact"],
  ]) {
    await nav.getByRole("link", { name }).click();
    await expect(page).toHaveURL(new RegExp(`#${id}$`));
    await expect(page.locator(`#${id} h2`)).toBeInViewport();
  }
});

test("the dial changes by click and keyboard", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("tab", { name: "Interface" })).toHaveAttribute("aria-selected", "true");
  await page.getByRole("tab", { name: "Data" }).click();
  await expect(page.getByRole("tab", { name: "Data" })).toHaveAttribute("aria-selected", "true");
  await expect(page.locator("#area-data")).toBeVisible();
  await expect(page.locator("#area-interface")).toBeHidden();
  await page.keyboard.press("ArrowRight");
  await expect(page.getByRole("tab", { name: "Cloud" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("Home");
  await expect(page.getByRole("tab", { name: "Interface" })).toHaveAttribute("aria-selected", "true");
  await page.keyboard.press("End");
  await expect(page.locator("#area-cloud")).toBeVisible();
});

test("an unknown address shows the 404 page", async ({ page }) => {
  const response = await page.goto("/no-such-page");
  expect(response?.status()).toBe(404);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This page doesn't exist.");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
  await page.getByRole("link", { name: "Back to the home page" }).click();
  await expect(page).toHaveURL("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Abner Bittencourt Rocha");
});

test("the resume is served as a PDF", async ({ page, request }) => {
  await page.goto("/");
  const href = await page.getByRole("link", { name: "Résumé (PDF)" }).getAttribute("href");
  const response = await request.get(href ?? "");
  expect(response.status()).toBe(200);
  expect(response.headers()["content-type"]).toBe("application/pdf");
  expect(response.headers()["content-security-policy"]).toBeUndefined();
  expect((await response.body()).subarray(0, 4).toString()).toBe("%PDF");
});

test("the page does not scroll sideways at 360 px", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/");
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBe(0);
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("the text is complete", async ({ page }) => {
    await page.goto("/");
    for (const area of ["interface", "api", "data", "cloud"]) {
      await expect(page.locator(`#area-${area}`)).toBeVisible();
    }
    const body = page.locator("body");
    await expect(body).toContainText("Event-driven services on AWS");
    await expect(body).toContainText("Languages: TypeScript, Python, Java, SQL");
    await expect(body).toContainText("Revelo (Contractor)");
    await expect(body).toContainText("Moved legacy Vue.js components");
    await expect(body).toContainText("I'm open to remote roles.");
  });
});

test("the dial colors the whole page, and so do the tools and the small dial", async ({ page }) => {
  await page.goto("/");
  const area = () => page.locator("html").getAttribute("data-area");
  await page.getByRole("tab", { name: "Cloud" }).click();
  await expect.poll(area).toBe("cloud");
  await page.getByRole("button", { name: "Java" }).click();
  await expect.poll(area).toBe("api");
  await expect(page.getByRole("button", { name: "NestJS" })).toHaveCount(2);
  await expect(page.getByRole("button", { name: "NestJS" }).first()).toHaveAttribute("aria-pressed", "true");
  await page.getByRole("button", { name: /Turn the dial/ }).click();
  await expect.poll(area).toBe("data");
});

test("the pr-panel demo shows the worst state", async ({ page }) => {
  await page.goto("/");
  const demo = page.getByRole("group", { name: "pr-panel demo" });
  await expect(demo.getByRole("status")).toContainText("running");
  await demo.getByRole("button", { name: /#128/ }).click();
  await expect(demo.getByRole("status")).toContainText("failed");
  await demo.getByRole("button", { name: /#128/ }).click();
  await expect(demo.getByRole("status")).toContainText("passed");
});

test.describe("from another time zone", () => {
  test.use({ timezoneId: "Asia/Kolkata", locale: "en-GB" });

  test("the clock converts a chosen time to Brazil", async ({ page }) => {
    await page.goto("/");
    const contact = page.locator("#contact");
    await expect(contact).toContainText("You are 8 hours and 30 minutes ahead of me.");
    await contact.getByRole("slider").fill("960");
    await expect(contact).toContainText("16:00 for you");
    await expect(contact.locator(".time-value")).toHaveText("7:30");
    await contact.getByRole("button", { name: "Back to now" }).click();
    await expect(contact.getByRole("button", { name: "Back to now" })).toBeHidden();
  });
});
