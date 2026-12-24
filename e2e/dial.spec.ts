import { expect, test } from "@playwright/test";
import type { Page } from "@playwright/test";

interface Point {
  x: number;
  y: number;
}

async function placeDial(page: Page) {
  await page.evaluate(() => {
    const face = document.querySelector(".dial-face");
    if (face) window.scrollTo({ top: face.getBoundingClientRect().top + scrollY - 140, behavior: "instant" });
  });
  const box = await page.locator(".dial-face").boundingBox();
  if (!box) throw new Error("dial not found");
  const at = (degrees: number): Point => ({
    x: box.x + box.width / 2 + box.width * 0.36 * Math.sin((degrees * Math.PI) / 180),
    y: box.y + box.height / 2 - box.width * 0.36 * Math.cos((degrees * Math.PI) / 180),
  });
  return { box, at };
}

async function touchDrag(page: Page, path: Point[]) {
  const session = await page.context().newCDPSession(page);
  const [first, ...rest] = path;
  if (!first) return;
  await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [first] });
  for (const point of rest) {
    await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [point] });
    await page.waitForTimeout(16);
  }
  await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
}

const selectedTab = (page: Page) => page.locator('[role="tab"][aria-selected="true"]');
const pageScroll = (page: Page) => page.evaluate(() => window.scrollY);
const rotorAngle = (page: Page) =>
  page.evaluate(() => {
    const match = /rotate\((-?[\d.]+)deg\)/.exec(document.querySelector<SVGElement>(".dial-rotor")?.style.transform ?? "");
    return match ? Number(match[1]) : 0;
  });

test.describe("on a touch screen", () => {
  test.use({ hasTouch: true, isMobile: true, viewport: { width: 360, height: 740 } });

  for (const [name, startDegrees] of [
    ["the ring", 45],
    ["a stop", 90],
  ] as const) {
    test(`a vertical swipe from ${name} scrolls the page`, async ({ page }) => {
      await page.goto("/");
      const { at } = await placeDial(page);
      const start = at(startDegrees);
      const before = await pageScroll(page);
      await touchDrag(
        page,
        Array.from({ length: 10 }, (_, step) => ({ x: start.x, y: start.y - step * 15 })),
      );
      await expect.poll(() => pageScroll(page)).toBeGreaterThan(before + 50);
      await expect(selectedTab(page)).toHaveText("Interface");
    });
  }

  test("a horizontal drag from the ring turns the dial and leaves it on a stop", async ({ page }) => {
    await page.goto("/");
    const { at } = await placeDial(page);
    const start = at(45);
    const before = await pageScroll(page);
    await touchDrag(
      page,
      Array.from({ length: 10 }, (_, step) => ({ x: start.x - step * 12, y: start.y })),
    );
    await expect(selectedTab(page)).not.toHaveText("Interface");
    await expect.poll(async () => Math.abs(((await rotorAngle(page)) / 90) % 1)).toBeLessThan(0.01);
    expect(await pageScroll(page)).toBe(before);
  });
});

test("catching the spinning dial and letting go settles on the nearest stop", async ({ page }) => {
  await page.goto("/");
  const { at } = await placeDial(page);
  await page.mouse.move(at(0).x, at(0).y);
  await page.mouse.down();
  for (let degrees = 5; degrees <= 40; degrees += 5) {
    await page.mouse.move(at(degrees).x, at(degrees).y);
    await page.waitForTimeout(6);
  }
  await page.mouse.up();
  await page.waitForTimeout(90);
  await page.mouse.move(at(-45).x, at(-45).y);
  await page.mouse.down();
  const held = await rotorAngle(page);
  await page.mouse.up();
  const nearest = ["Interface", "API", "Data", "Cloud"][(((Math.round(held / 90) % 4) + 4) % 4)];
  await expect(selectedTab(page)).toHaveText(nearest ?? "");
  await expect.poll(() => rotorAngle(page)).toBe(Math.round(held / 90) * 90);
});

test("an arrow key places the ring at once", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("tab", { name: "Interface" }).focus();
  await page.keyboard.press("ArrowRight");
  expect(await rotorAngle(page)).toBe(90);
});

test("the ring fits a phone held sideways, with the text under it", async ({ page }) => {
  await page.setViewportSize({ width: 740, height: 360 });
  await page.goto("/");
  const face = await page.locator(".dial-face").boundingBox();
  const areas = await page.locator(".dial-areas").boundingBox();
  expect(face?.height).toBeLessThanOrEqual(360);
  expect(areas?.y).toBeGreaterThanOrEqual((face?.y ?? 0) + (face?.height ?? 0));
});

test.describe("with text at 200%", () => {
  test.use({ bypassCSP: true });

  for (const width of [360, 768, 1440]) {
    test(`nothing overlaps or is cut at ${width} px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto("/");
      await page.addStyleTag({ content: "html { font-size: 200%; }" });
      await page.getByRole("tab", { name: "API" }).click();
      const result = await page.evaluate(() => {
        const area = document.querySelector("#area-api")?.getBoundingClientRect();
        const pills = [...document.querySelectorAll(".dial-stop a")].map((pill) => pill.getBoundingClientRect());
        const overlapping = pills.filter(
          (pill) =>
            area &&
            !(pill.right < area.left || pill.left > area.right || pill.bottom < area.top || pill.top > area.bottom),
        );
        const cut = [...document.querySelectorAll("h1, h2, h3, a, p, li")].filter((element) => {
          const box = element.getBoundingClientRect();
          return box.width > 0 && (box.right > innerWidth + 1 || box.left < -1);
        });
        return { overlapping: overlapping.length, cut: cut.map((element) => element.textContent?.slice(0, 20)) };
      });
      expect(result).toEqual({ overlapping: 0, cut: [] });
    });
  }
});
