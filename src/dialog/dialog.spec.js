import { expect, test } from "@playwright/test";

const componentPath = process.env.DIALOG_TEST_PATH ?? "/src/dialog/preview.html";

test("dialog opens, closes, and restores focus to its opener", async ({ page }) => {
	await page.goto(componentPath);

	const dialogComponent = page.locator("[data-dialog]").first();
	const trigger = dialogComponent.locator("[data-dialog-open]");
	const dialog = dialogComponent.locator("[data-dialog-element]");

	const dialogId = await dialog.getAttribute("id");
	expect(dialogId).toBeTruthy();
	await expect(trigger).toHaveAttribute("aria-controls", dialogId);
	await expect(dialog).toHaveAttribute("aria-labelledby", /.+/);
	await expect(dialog).toBeHidden();

	await trigger.click();
	await expect(dialog).toBeVisible();
	await expect(dialog).toHaveJSProperty("open", true);

	await dialog.locator("[data-dialog-close]").first().click();
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();
});

test("dialog closes with Escape and when its backdrop is clicked", async ({ page }) => {
	await page.goto(componentPath);

	const dialogComponent = page.locator("[data-dialog]").first();
	const trigger = dialogComponent.locator("[data-dialog-open]");
	const dialog = dialogComponent.locator("[data-dialog-element]");

	await trigger.click();
	await page.keyboard.press("Escape");
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();

	await trigger.click();
	await page.mouse.click(4, 4);
	await expect(dialog).toBeHidden();
	await expect(trigger).toBeFocused();
});

test("dialog initialization finds external openers without using IDs as selectors", async ({
	page,
}) => {
	await page.goto(componentPath);

	const opened = await page.evaluate(async () => {
		const partialContainer = document.createElement("div");
		const dialogComponent = document.createElement("div");
		dialogComponent.dataset.dialog = "";
		const trigger = document.createElement("button");
		trigger.type = "button";
		trigger.dataset.dialogOpen = "";

		const dialog = document.createElement("dialog");
		dialog.dataset.dialogElement = "";
		dialog.id = 'example"dialog';
		trigger.setAttribute("aria-controls", dialog.id);

		const title = document.createElement("h2");
		title.id = "example-dialog-title";
		title.textContent = "Example dialog";
		dialog.setAttribute("aria-labelledby", title.id);

		const closeButton = document.createElement("button");
		closeButton.type = "button";
		closeButton.dataset.dialogClose = "";

		dialog.append(title, closeButton);
		dialogComponent.append(dialog);
		partialContainer.append(dialogComponent);
		document.body.append(trigger, partialContainer);

		const { initDialogs } = await import("/src/dialog/dialog.js");
		initDialogs(partialContainer);
		trigger.click();

		return dialog.open;
	});

	expect(opened).toBe(true);
});
