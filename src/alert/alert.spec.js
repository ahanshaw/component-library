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
