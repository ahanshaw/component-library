import { expect, test } from "@playwright/test";

const componentPath = process.env.TABLE_TEST_PATH ?? "/src/table/preview.html";

test("table scroll region is focusable only when it overflows", async ({ page }) => {
	await page.setViewportSize({ width: 1280, height: 900 });
	await page.goto(componentPath);

	const scrollRegion = page.locator("[data-table-scroll]");
	await expect(scrollRegion).toHaveRole("region");
	await expect(scrollRegion).toHaveAccessibleName("Table Title");
	await scrollRegion.evaluate((element) => {
		element.parentElement.style.maxWidth = "none";
		element.parentElement.style.width = "800px";
	});
	await expect(scrollRegion).not.toHaveAttribute("tabindex");

	await scrollRegion.evaluate((element) => {
		element.style.width = "12rem";
	});

	await expect
		.poll(() => scrollRegion.evaluate((element) => element.scrollWidth > element.clientWidth))
		.toBe(true);
	await expect(scrollRegion).toHaveAttribute("tabindex", "0");

	await scrollRegion.focus();
	await page.keyboard.press("ArrowRight");
	await expect
		.poll(() => scrollRegion.evaluate((element) => element.scrollLeft))
		.toBeGreaterThan(0);

	await scrollRegion.evaluate((element) => {
		element.style.removeProperty("width");
	});
	await expect(scrollRegion).not.toHaveAttribute("tabindex");
});
