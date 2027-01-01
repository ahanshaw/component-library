import { expect, test } from "@playwright/test";

const componentPath = process.env.TABS_TEST_PATH ?? "/src/tabs/preview.html";

test("tabs update their ARIA state and show the selected panel", async ({ page }) => {
	await page.goto(componentPath);

	const tabs = page.locator("[data-tabs]");
	const tabButtons = tabs.locator('[role="tab"]');
	const panels = tabs.getByRole("tabpanel", { includeHidden: true });
	const tabCount = await tabButtons.count();
	const targetIndex = tabCount > 1 ? 1 : 0;

	expect(tabCount).toBeGreaterThan(0);
	await expect(panels).toHaveCount(tabCount);
	const firstTabId = await tabButtons.nth(0).getAttribute("id");
	const firstPanelId = await tabButtons.nth(0).getAttribute("aria-controls");
	await expect(panels.nth(0)).toHaveAttribute("id", firstPanelId);
	await expect(panels.nth(0)).toHaveAttribute("aria-labelledby", firstTabId);
	await expect(tabButtons.nth(0)).toHaveAttribute("aria-selected", "true");
	await expect(panels.nth(0)).toBeVisible();
	if (tabCount > 1) await expect(panels.nth(1)).toBeHidden();

	await tabButtons.nth(targetIndex).click();

	await expect(tabButtons.nth(targetIndex)).toHaveAttribute("aria-selected", "true");
	await expect(panels.nth(targetIndex)).toBeVisible();
	if (targetIndex !== 0) {
		await expect(tabButtons.nth(0)).toHaveAttribute("aria-selected", "false");
		await expect(panels.nth(0)).toBeHidden();
	}
});

test("arrow keys, Home, and End move focus and activate tabs", async ({ page }) => {
	await page.goto(componentPath);

	const tabButtons = page.locator('[data-tabs] [role="tab"]');
	const lastTabIndex = (await tabButtons.count()) - 1;

	await tabButtons.nth(0).focus();
	await page.keyboard.press("ArrowRight");
	const nextTabIndex = lastTabIndex > 0 ? 1 : 0;
	await expect(tabButtons.nth(nextTabIndex)).toBeFocused();
	await expect(tabButtons.nth(nextTabIndex)).toHaveAttribute("aria-selected", "true");

	await page.keyboard.press("End");
	await expect(tabButtons.nth(lastTabIndex)).toBeFocused();
	await expect(tabButtons.nth(lastTabIndex)).toHaveAttribute("aria-selected", "true");

	await page.keyboard.press("Home");
	await expect(tabButtons.nth(0)).toBeFocused();
	await expect(tabButtons.nth(0)).toHaveAttribute("aria-selected", "true");
});

test("overflowing tabs become an accordion and keep the active tab in its toggle", async ({
	page,
}) => {
	await page.setViewportSize({ width: 375, height: 812 });
	await page.goto(componentPath);

	const tabs = page.locator("[data-tabs]");
	const toggle = tabs.locator("[data-tabs-toggle]");
	const tablist = tabs.locator('[role="tablist"]');
	const tabButtons = tablist.locator('[role="tab"]');
	const lastTabIndex = (await tabButtons.count()) - 1;

	await tabs.evaluate((component) => {
		component.style.width = "12rem";
	});
	await expect
		.poll(() =>
			tabs.evaluate((component) => {
				const list = component.querySelector('[role="tablist"]');
				return list.scrollWidth > component.clientWidth;
			}),
		)
		.toBe(true);
	await expect(toggle).toBeVisible();
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(tablist).toBeHidden();

	await toggle.click();
	await expect(tablist).toBeVisible();
	await expect(tablist).toHaveAttribute("aria-orientation", "vertical");

	const lastTabLabel = (await tabButtons.nth(lastTabIndex).innerText()).trim();
	const nextTabIndex = lastTabIndex > 0 ? 1 : 0;
	await tabButtons.nth(0).focus();
	await page.keyboard.press("ArrowDown");
	await expect(tabButtons.nth(nextTabIndex)).toBeFocused();
	await expect(tabButtons.nth(nextTabIndex)).toHaveAttribute("aria-selected", "true");

	await page.keyboard.press("Escape");
	await expect(tablist).toBeHidden();
	await expect(toggle).toBeFocused();

	await toggle.click();
	await tabButtons.nth(lastTabIndex).click();
	await expect(toggle).toHaveText(lastTabLabel);
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(tablist).toBeHidden();
	await expect(
		tabs.getByRole("tabpanel", { includeHidden: true }).nth(lastTabIndex),
	).toBeVisible();

	await tabs.evaluate((component) => {
		component.style.removeProperty("width");
	});
	await page.setViewportSize({ width: 1280, height: 900 });
	await expect(toggle).toBeHidden();
	await expect(tablist).toBeVisible();
	await expect(tabButtons.nth(lastTabIndex)).toHaveAttribute("aria-selected", "true");
	await expect(tabButtons.nth(lastTabIndex)).toBeFocused();
});
