import { expect, test } from "@playwright/test";

const componentPath = process.env.JUMPLINKS_TEST_PATH ?? "/src/jumplinks/preview.html";

test("overflowing jump links collapse, navigate, and respond to keyboard", async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto(componentPath);

	const component = page.locator("[data-jumplinks]");
	const toggle = component.locator("[data-jumplinks-toggle]");
	const linkList = component.locator("[data-jumplinks-list]");
	const firstLink = linkList.getByRole("link", { name: "Section One" });

	await component.evaluate((element) => {
		element.style.width = "12rem";
	});
	await expect
		.poll(() =>
			component.evaluate((element) => {
				const list = element.querySelector("[data-jumplinks-list]");
				return list.scrollWidth > element.clientWidth;
			}),
		)
		.toBe(true);

	await expect(toggle).toBeVisible();
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(linkList).toBeHidden();

	await toggle.click();
	await expect(toggle).toHaveAttribute("aria-expanded", "true");
	await expect(linkList).toBeVisible();

	await page.keyboard.press("Escape");
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(linkList).toBeHidden();
	await expect(toggle).toBeFocused();

	await toggle.click();
	await firstLink.click();
	await expect(page).toHaveURL(/#one$/);
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(page.locator("#one")).toBeFocused();

	await component.evaluate((element) => {
		element.style.removeProperty("width");
		element.parentElement.style.maxWidth = "none";
		element.parentElement.style.width = "800px";
	});
	await expect(toggle).toBeHidden();
	await expect(linkList).toBeVisible();
});

test("jump links stick to the top while the page scrolls", async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto(componentPath);

	const component = page.locator("[data-jumplinks]");
	const initialTop = await component.evaluate((element) => element.getBoundingClientRect().top);
	expect(initialTop).toBeGreaterThan(0);

	await page.evaluate(() => window.scrollTo(0, 500));
	await expect
		.poll(() =>
			component.evaluate((element) => Math.round(element.getBoundingClientRect().top)),
		)
		.toBe(0);
});

test("expanded jump links close on outside pointer or focus", async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto(componentPath);

	const component = page.locator("[data-jumplinks]");
	const toggle = component.locator("[data-jumplinks-toggle]");
	const linkList = component.locator("[data-jumplinks-list]");
	const links = linkList.getByRole("link");

	await component.evaluate((element) => {
		element.style.width = "12rem";
	});
	await expect(toggle).toBeVisible();

	await toggle.click();
	await expect(linkList).toBeVisible();
	await page.locator("h1").dispatchEvent("pointerdown", {
		bubbles: true,
		pointerType: "touch",
	});
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(linkList).toBeHidden();

	await toggle.click();
	await links.last().focus();
	await page.locator("h1").dispatchEvent("pointerdown", {
		bubbles: true,
		pointerType: "touch",
	});
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(toggle).toBeFocused();

	await toggle.click();
	await links.last().focus();
	await page.locator(".preview-back-link").focus();
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(linkList).toBeHidden();
});
