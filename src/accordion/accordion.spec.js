import { expect, test } from "@playwright/test";

const componentPath = process.env.ACCORDION_TEST_PATH ?? "/src/accordion/preview.html";

test("accordion markup and browser interaction work", async ({ page }) => {
	await page.goto(componentPath);

	const accordion = page.locator("[data-accordion]").first();
	const trigger = accordion.locator("[data-accordion-trigger]");
	const panel = accordion.locator("[data-accordion-panel]");

	await expect(accordion).toBeVisible();
	await expect(trigger).toHaveCount(1);
	await expect(panel).toHaveCount(1);

	const panelId = await panel.getAttribute("id");
	expect(panelId).toBeTruthy();
	await expect(trigger).toHaveAttribute("aria-controls", panelId);
	await expect(trigger).toHaveAttribute("aria-expanded", "false");
	await expect(panel).toBeHidden();

	await page.evaluate(async () => {
		const { initAccordions } = await import("/src/accordion/accordion.js");
		initAccordions(document);
	});

	await accordion.evaluate((element) => {
		element.addEventListener(
			"accordion-toggle",
			(event) => {
				element.setAttribute("data-last-open", String(event.detail.open));
			},
			{ once: true },
		);
	});

	await trigger.click();
	await expect(trigger).toHaveAttribute("aria-expanded", "true");
	await expect(panel).toBeVisible();
	await expect(accordion).toHaveAttribute("data-last-open", "true");

	await trigger.click();
	await expect(trigger).toHaveAttribute("aria-expanded", "false");
	await expect(panel).toBeHidden();
});
