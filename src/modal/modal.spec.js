import { expect, test } from "@playwright/test";

const componentPath = process.env.MODAL_TEST_PATH ?? "/src/modal/preview.html";

test("modal opens, closes, and restores focus to its opener", async ({ page }) => {
	await page.goto(componentPath);

	const modal = page.locator("[data-modal]").first();
	const trigger = modal.locator("[data-modal-open]");
	const dialog = modal.locator("[data-modal-dialog]");

	const dialogId = await dialog.getAttribute("id");
	expect(dialogId).toBeTruthy();
	await expect(trigger).toHaveAttribute("aria-controls", dialogId);
	await expect(dialog).toHaveAttribute("aria-labelledby", /.+/);
	await expect(dialog).toBeHidden();

	await trigger.click();
	await expect(dialog).toBeVisible();
	await expect(dialog).toHaveJSProperty("open", true);

	await dialog.locator("[data-modal-close]").first().click();
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();
});

test("modal closes with Escape and when its backdrop is clicked", async ({ page }) => {
	await page.goto(componentPath);

	const modal = page.locator("[data-modal]").first();
	const trigger = modal.locator("[data-modal-open]");
	const dialog = modal.locator("[data-modal-dialog]");

	await trigger.click();
	await page.keyboard.press("Escape");
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();

	await trigger.click();
	await page.mouse.click(4, 4);
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();
});

test("modal initialization finds external openers without using IDs as selectors", async ({
	page,
}) => {
	await page.goto(componentPath);

	const opened = await page.evaluate(async () => {
		const partialContainer = document.createElement("div");
		const modal = document.createElement("div");
		modal.dataset.modal = "";
		const trigger = document.createElement("button");
		trigger.type = "button";
		trigger.dataset.modalOpen = "";

		const dialog = document.createElement("dialog");
		dialog.dataset.modalDialog = "";
		dialog.id = 'example"modal';
		trigger.setAttribute("aria-controls", dialog.id);

		const title = document.createElement("h2");
		title.id = "example-modal-title";
		title.textContent = "Example modal";
		dialog.setAttribute("aria-labelledby", title.id);

		const closeButton = document.createElement("button");
		closeButton.type = "button";
		closeButton.dataset.modalClose = "";

		dialog.append(title, closeButton);
		modal.append(dialog);
		partialContainer.append(modal);
		document.body.append(trigger, partialContainer);

		const { initModals } = await import("/src/modal/modal.js");
		initModals(partialContainer);
		trigger.click();

		return dialog.open;
	});

	expect(opened).toBe(true);
});
