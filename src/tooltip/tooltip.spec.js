import { expect, test } from "@playwright/test";

const componentPath = process.env.TOOLTIP_TEST_PATH ?? "/src/tooltip/preview.html";

test("tooltip appears on focus and can be dismissed with Escape", async ({ page }) => {
	await page.goto(componentPath);

	const tooltip = page.locator("[data-tooltip]").first();
	const trigger = tooltip.locator("[data-tooltip-trigger]");
	const content = tooltip.locator("[data-tooltip-content]");

	await expect(trigger).toHaveAttribute("aria-describedby", await content.getAttribute("id"));
	await expect(content).toHaveAttribute("role", "tooltip");
	await expect(content).toBeHidden();

	await trigger.focus();
	await expect(content).toBeVisible();

	await page.keyboard.press("Escape");
	await expect(content).toBeHidden();
	await expect(trigger).toBeFocused();

	await trigger.evaluate((element) => element.blur());
	await expect(content).toBeHidden();
});

test("tooltip reappears when the pointer quickly re-enters after Escape", async ({
	page,
}) => {
	await page.goto(componentPath);

	const tooltip = page.locator("[data-tooltip]").first();
	const trigger = tooltip.locator("[data-tooltip-trigger]");
	const content = tooltip.locator("[data-tooltip-content]");

	await trigger.hover();
	await trigger.focus();
	await page.keyboard.press("Escape");
	await expect(content).toBeHidden();

	await trigger.evaluate((element) => element.blur());
	await tooltip.evaluate((element) => {
		element.dispatchEvent(new PointerEvent("pointerleave"));
		element.dispatchEvent(new PointerEvent("pointerenter"));
	});

	await expect(content).toBeVisible();
});

test("tooltip remains visible while hovered and hides when the pointer leaves", async ({
	page,
}) => {
	await page.goto(componentPath);

	const tooltip = page.locator("[data-tooltip]").first();
	const trigger = tooltip.locator("[data-tooltip-trigger]");
	const content = tooltip.locator("[data-tooltip-content]");

	await trigger.hover();
	await expect(content).toBeVisible();

	await content.hover();
	await expect(content).toBeVisible();

	await page.mouse.move(0, 0);
	await expect(content).toBeHidden();
});

test("touch activation toggles the tooltip and an outside touch dismisses it", async ({
	page,
}) => {
	await page.goto(componentPath);

	const tooltip = page.locator("[data-tooltip]").first();
	const trigger = tooltip.locator("[data-tooltip-trigger]");
	const content = tooltip.locator("[data-tooltip-content]");

	await trigger.evaluate((element) => {
		element.dispatchEvent(
			new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch" }),
		);
	});
	await expect(content).toBeVisible();

	await trigger.evaluate((element) => {
		element.dispatchEvent(
			new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch" }),
		);
	});
	await expect(content).toBeHidden();

	await trigger.evaluate((element) => {
		element.dispatchEvent(
			new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch" }),
		);
	});
	await expect(content).toBeVisible();

	await page.locator("body").evaluate((element) => {
		element.dispatchEvent(
			new PointerEvent("pointerdown", { bubbles: true, pointerType: "touch" }),
		);
	});
	await expect(content).toBeHidden();
});

test("tooltip repositions to fit viewport edges", async ({ page }) => {
	await page.goto(componentPath);

	const tooltip = page.locator("[data-tooltip]").first();
	const trigger = tooltip.locator("[data-tooltip-trigger]");
	const content = tooltip.locator("[data-tooltip-content]");

	await tooltip.evaluate((element) => {
		element.style.position = "fixed";
		element.style.left = "0";
		element.style.top = "300px";
	});
	await trigger.hover();
	await expect(content).toHaveAttribute("data-placement", "top-start");

	const leftEdge = await content.evaluate((element) => element.getBoundingClientRect().left);
	expect(leftEdge).toBeGreaterThanOrEqual(0);

	await page.mouse.move(0, 0);
	await expect(content).toBeHidden();

	await tooltip.evaluate((element) => {
		element.style.left = "auto";
		element.style.right = "0";
	});
	await trigger.hover();
	await expect(content).toHaveAttribute("data-placement", "top-end");

	await page.mouse.move(0, 0);
	await expect(content).toBeHidden();

	await tooltip.evaluate((element) => {
		element.style.left = "50%";
		element.style.right = "auto";
		element.style.top = "0";
	});
	await trigger.hover();
	await expect(content).toHaveAttribute("data-placement", "bottom-center");
});
