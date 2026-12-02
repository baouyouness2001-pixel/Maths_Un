const { test, expect } = require("@playwright/test");

const BASE_URL = process.env.BASE_URL || "http://127.0.0.1:4173";

test.describe("Uness UI smoke checks", () => {
  test("first-visit gate, home cards, PDF links, menu and theme", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await expect(page.locator("#gate")).toBeVisible();
    await page.locator("#name-input").fill("UI Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await expect(page.locator("#welcome")).toBeHidden();
    await expect(page.locator(".soon")).toContainText("البحث داخل الموقع");
    await expect(page.locator(".soon")).toContainText("Programmation en langage C");
    await expect(page.locator(".soon")).not.toContainText("محتوى الشابتر 2");
    await expect(page.locator(".soon")).not.toContainText("QCM لكل فقرة");
    await expect(page.locator(".soon")).not.toContainText("Mode Examen");
    await expect(page.locator(".soon")).not.toContainText("تُبنى بعد إكمال محتوى الشوابتر");
    await expect(page.locator('.chap-card[data-chap="chap1"] a[download]')).toHaveAttribute("href", /Resume_Chap1_Youness_Baou\.pdf/);
    await expect(page.locator('.chap-card[data-chap="chap2"] a[download]')).toHaveAttribute("href", /Resume_Chap2_Youness_Baou\.pdf/);
    await expect(page.locator('.chap-card[data-chap="chap3"] a[href*="chap3"]')).toHaveCount(0);
    await expect(page.locator('.chap-card[data-chap="chap4"] a[href*="chap4"]')).toHaveCount(0);
    await expect(page.locator(".ad-card")).toBeVisible();
    await page.locator("[data-ad-video-ph]").click();
    await expect(page.locator("[data-ad-video] iframe")).toHaveAttribute("src", /instagram\.com/);
    await page.locator("#menu-btn").click();
    await expect(page.locator("#menu-panel")).toHaveClass(/show/);
    await page.locator("#menu-close").click();
    await expect(page.locator("#menu-panel")).toHaveCSS("pointer-events", "none");
    await page.locator("#theme-btn").click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
    await expect(page.locator("#home")).toBeVisible();
    expect(await page.evaluate(() => localStorage.getItem("yb-name"))).toBeTruthy();
  });

  test("Chapter 2 QCM answers and advances", async ({ page }) => {
    await page.goto(`${BASE_URL}/qcm.html?chap=chap2`);
    await expect(page.locator(".qcm-choice").first()).toBeVisible({ timeout: 10000 });
    await expect(page.locator("#q-counter")).toContainText("1 / 22");
    await page.locator(".qcm-choice").first().click();
    await expect(page.locator("#qcm-explain")).toBeVisible();
    await expect(page.locator("#qcm-next")).toBeVisible();
    await page.locator("#qcm-next").click();
    await expect(page.locator("#q-counter")).toContainText("2 / 22");
  });

  test("Chapter 2 flashcards flip and navigate", async ({ page }) => {
    await page.goto(`${BASE_URL}/flashcards.html?chap=chap2`);
    const card = page.locator("#fc-card");
    await expect(card).toBeVisible({ timeout: 10000 });
    await expect(card.locator(".fc-q")).toBeVisible();
    await page.locator("#fc-flip").click();
    await expect(card).toHaveClass(/flipped/);
    await expect(card.locator(".fc-a")).toBeVisible();
    await page.locator("#fc-next").click();
    await expect(card.locator(".fc-corner")).toContainText("2 / 29");
  });

  test("calculator evaluates scientific, complex, polynomial and fraction inputs", async ({ page }) => {
    await page.goto(`${BASE_URL}/tools.html`);
    await page.locator("#sci-input").fill("2+3");
    await page.locator("#sci-eq").click();
    await expect(page.locator("#sci-result")).toBeVisible();
    await expect(page.locator("#sci-result")).toContainText("5");

    await page.locator('.calc-mode[data-mode="cx"]').click();
    await page.locator("#cx-input").fill("(1+2i)*(3-i)");
    await page.locator("#cx-eq").click();
    await expect(page.locator("#cx-result")).toBeVisible();
    await expect(page.locator("#cx-result")).toContainText("5");

    await page.locator('.calc-mode[data-mode="poly"]').click();
    await page.locator("#poly-a").fill("x^2+1");
    await page.locator("#poly-b").fill("x+1");
    await page.locator('[data-poly-op="add"]').click();
    await expect(page.locator("#poly-result")).toBeVisible();
    await expect(page.locator("#poly-result")).toContainText("X");

    await page.locator('.calc-mode[data-mode="frac"]').click();
    await page.locator("#frac-input").fill("1/2+1/3");
    await page.locator("#frac-eq").click();
    await expect(page.locator("#frac-result")).toBeVisible();
    await expect(page.locator("#frac-result")).toContainText("5");
  });

  test("mobile layout has no horizontal overflow", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Mobile Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    const metrics = await page.evaluate(() => ({
      width: document.documentElement.clientWidth,
      scrollWidth: document.documentElement.scrollWidth
    }));
    expect(metrics.scrollWidth).toBeLessThanOrEqual(metrics.width + 1);
    await expect(page.locator(".chapters-grid")).toBeVisible();
  });
});

test.describe("Side menu anchoring and French flashcard badges", () => {
  const ARABIC = /[\u0600-\u06FF]/;

  async function openMenuAndGetRect(page) {
    await page.locator("#menu-btn").click();
    await expect(page.locator("#menu-panel")).toHaveClass(/show/);
    // The drawer slides in with a 0.3s transform transition: poll until it
    // rests flush with the right edge instead of measuring mid-animation.
    await expect.poll(async () => page.evaluate(() => {
      const r = document.getElementById("menu-panel").getBoundingClientRect();
      return Math.abs(r.right - document.documentElement.clientWidth) + Math.abs(r.top);
    }), { timeout: 3000, message: "menu panel should rest flush with the right edge" }).toBeLessThanOrEqual(1);
    return page.evaluate(() => {
      const r = document.getElementById("menu-panel").getBoundingClientRect();
      return {
        top: r.top, bottom: r.bottom, left: r.left, right: r.right,
        width: r.width, height: r.height,
        vw: document.documentElement.clientWidth,
        vh: document.documentElement.clientHeight
      };
    });
  }

  test("menu drawer is a full-height side panel flush with the right edge (desktop, RTL home)", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Menu Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    const r = await openMenuAndGetRect(page);
    expect(Math.abs(r.top), "panel touches the top edge").toBeLessThanOrEqual(1);
    expect(Math.abs(r.bottom - r.vh), "panel spans the full height").toBeLessThanOrEqual(1);
    expect(Math.abs(r.right - r.vw), "panel is flush with the right edge (RTL)").toBeLessThanOrEqual(1);
    expect(r.width).toBeGreaterThan(200);
    await page.locator("#menu-close").click();
    await expect(page.locator("#menu-panel")).not.toHaveClass(/show/);
  });

  test("hidden menu panel never strands in the middle of LTR pages (tools, QCM, flashcards)", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    for (const path of ["tools.html", "qcm.html?chap=chap1", "flashcards.html?chap=chap1"]) {
      await page.goto(`${BASE_URL}/${path}`);
      await expect(page.locator("#menu-btn")).toBeVisible({ timeout: 10000 });
      const hidden = await page.evaluate(() => {
        const r = document.getElementById("menu-panel").getBoundingClientRect();
        return { left: r.left, right: r.right, vw: document.documentElement.clientWidth };
      });
      expect(hidden.left, `hidden panel must be fully off-screen on ${path}`).toBeGreaterThanOrEqual(hidden.vw - 1);
      const shown = await openMenuAndGetRect(page);
      expect(Math.abs(shown.top), `panel top edge on ${path}`).toBeLessThanOrEqual(1);
      expect(Math.abs(shown.bottom - shown.vh), `panel full height on ${path}`).toBeLessThanOrEqual(1);
      expect(Math.abs(shown.right - shown.vw), `panel flush right edge on ${path}`).toBeLessThanOrEqual(1);
      await page.locator("#menu-close").click();
      await expect(page.locator("#menu-panel")).not.toHaveClass(/show/);
    }
  });

  test("menu drawer stays a full-height side panel on mobile", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await page.goto(`${BASE_URL}/tools.html`);
    await expect(page.locator("#menu-btn")).toBeVisible({ timeout: 10000 });
    const r = await openMenuAndGetRect(page);
    expect(Math.abs(r.top)).toBeLessThanOrEqual(1);
    expect(Math.abs(r.bottom - r.vh)).toBeLessThanOrEqual(1);
    expect(Math.abs(r.right - r.vw)).toBeLessThanOrEqual(1);
    expect(r.width, "mobile panel width = min(400px, 92vw)").toBeGreaterThan(250);
    await page.locator("#menu-close").click();
  });

  test("open menu backdrop covers the WhatsApp button and bottom nav", async ({ page }) => {
    await page.setViewportSize({ width: 1365, height: 900 });
    await page.goto(`${BASE_URL}/`);
    await page.locator("#name-input").fill("Stacking Tester");
    await page.locator("#start-btn").click();
    await expect(page.locator("#home")).toBeVisible({ timeout: 10000 });
    await page.locator("#menu-btn").click();
    await expect(page.locator("#menu-panel")).toHaveClass(/show/);
    const stack = await page.evaluate(() => {
      const zi = sel => parseInt(getComputedStyle(document.querySelector(sel)).zIndex, 10);
      return { backdrop: zi(".menu-backdrop"), panel: zi(".menu-panel"), fab: zi(".fab") };
    });
    expect(stack.backdrop).toBeGreaterThan(stack.fab);
    expect(stack.panel).toBeGreaterThan(stack.fab);
    await page.locator("#menu-close").click();
  });

  test("flashcard mark badges display in French on both chapters", async ({ page }) => {
    for (const chap of ["chap1", "chap2"]) {
      await page.goto(`${BASE_URL}/flashcards.html?chap=${chap}`);
      const card = page.locator("#fc-card");
      await expect(card).toBeVisible({ timeout: 10000 });
      await page.locator("#fc-flip").click();
      await expect(card).toHaveClass(/flipped/);
      const markRow = page.locator("#fc-mark");
      if (await markRow.isHidden()) await card.click();
      await expect(markRow).toBeVisible();
      await page.locator("#fc-known").click();
      await expect(card).toHaveClass(/known/);
      let badge = await page.evaluate(() => getComputedStyle(document.querySelector("#fc-card .fc-front"), "::after").content);
      expect(badge, "known badge is French").toContain("Je connais");
      expect(badge, "known badge has no Arabic").not.toMatch(ARABIC);
      await page.locator("#fc-unknown").click();
      await expect(card).toHaveClass(/unknown/);
      badge = await page.evaluate(() => getComputedStyle(document.querySelector("#fc-card .fc-front"), "::after").content);
      expect(badge, "unknown badge is French").toContain("À revoir");
      expect(badge, "unknown badge has no Arabic").not.toMatch(ARABIC);
    }
  });

  test("QCM explanation below the question stays Arabic", async ({ page }) => {
    await page.goto(`${BASE_URL}/qcm.html?chap=chap2`);
    await expect(page.locator(".qcm-choice").first()).toBeVisible({ timeout: 10000 });
    await page.locator(".qcm-choice").first().click();
    await expect(page.locator("#qcm-explain")).toBeVisible();
    const txt = await page.locator(".qcm-explain-ar").innerText();
    expect(txt.trim().length, "Arabic explanation is present").toBeGreaterThan(0);
    expect(txt).toMatch(ARABIC);
  });

  test("key pages load with no console errors and no failed requests", async ({ page }) => {
    const consoleErrors = [];
    const failed = [];
    page.on("console", m => { if (m.type() === "error") consoleErrors.push(m.text()); });
    page.on("response", r => { if (r.status() >= 400) failed.push(`${r.status()} ${r.url()}`); });
    for (const path of ["", "tools.html", "qcm.html?chap=chap1", "qcm.html?chap=chap2",
                        "flashcards.html?chap=chap1", "flashcards.html?chap=chap2",
                        "fiche.html?chap=chap1", "fiche.html?chap=chap2"]) {
      await page.goto(`${BASE_URL}/${path}`);
      await page.waitForTimeout(300);
    }
    expect(failed, "no request should fail with 4xx/5xx").toEqual([]);
    expect(consoleErrors, "no console errors").toEqual([]);
  });
});
