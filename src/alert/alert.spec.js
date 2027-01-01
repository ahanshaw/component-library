import { expect, test } from "@playwright/test";

const componentPath = process.env.ALERT_TEST_PATH ?? "/src/alert/preview.html";

test("alert is announced as a status and stays dismissed for the session", async ({ page }) => {
	await page.goto(componentPath);

	const alert = page.locator("[data-alert]").first();
	const dismissButton = alert.locator("[data-alert-dismiss]");

	await expect(alert).toHaveAttribute("role", "status");
	await expect(alert).toBeVisible();
	await expect(dismissButton).toHaveAccessibleName("Dismiss notification");

	await dismissButton.focus();
	await page.keyboard.press("Enter");

	await expect(alert).toBeHidden();

	await page.reload();
	await expect(alert).toBeHidden();
});

test("alert remains dismissible when sessionStorage reads are blocked", async ({ page }) => {
	const warnings = [];
	page.on("console", (message) => {
		if (message.type() === "warning") warnings.push(message.text());
	});
	await page.addInitScript(() => {
		Object.defineProperty(window, "sessionStorage", {
			configurable: true,
			get() {
				throw new DOMException("Storage access blocked", "SecurityError");
			},
		});
	});

	await page.goto(componentPath);
	const alert = page.locator("[data-alert]").first();
	await expect(alert).toBeVisible();
	await alert.locator("[data-alert-dismiss]").click();
	await expect(alert).toBeHidden();
	await expect.poll(() => warnings.length).toBe(1);
});

test("alert hides when sessionStorage writes are blocked", async ({ page }) => {
	const warnings = [];
	page.on("console", (message) => {
		if (message.type() === "warning") warnings.push(message.text());
	});
	await page.addInitScript(() => {
		Storage.prototype.setItem = () => {
			throw new DOMException("Storage write blocked", "SecurityError");
		};
	});

	await page.goto(componentPath);
	const alert = page.locator("[data-alert]").first();
	await expect(alert).toBeVisible();
	await alert.locator("[data-alert-dismiss]").click();
	await expect(alert).toBeHidden();
	await expect.poll(() => warnings.length).toBe(1);
});
