import { expect, test } from "@playwright/test";

const componentPath = process.env.COMBOBOX_TEST_PATH ?? "/src/combobox/preview.html";

test("combobox opens, selects an option, and updates its form value", async ({ page }) => {
	await page.goto(componentPath);

	const combobox = page.locator("[data-combobox]").first();
	const trigger = combobox.locator("[data-combobox-trigger]");
	const list = combobox.locator("[data-combobox-list]");
	const options = list.locator("[role='option']");
	const hiddenInput = combobox.locator("[data-combobox-input]");
	const optionCount = await options.count();
	expect(optionCount).toBeGreaterThan(0);
	const selectedIndex = await options.evaluateAll((elements) =>
		elements.findIndex((option) => option.getAttribute("aria-selected") === "true"),
	);
	expect(selectedIndex).toBeGreaterThanOrEqual(0);
	const targetIndex = (selectedIndex + 1) % optionCount;
	const targetValue = await options.nth(targetIndex).getAttribute("data-value");
	const targetLabel = (await options.nth(targetIndex).innerText()).trim();
	const listId = await list.getAttribute("id");

	await expect(trigger).toHaveAttribute("aria-controls", listId);
	await expect(trigger).toHaveAttribute("aria-expanded", "false");
	await expect(list).toBeHidden();

	await trigger.click();
	await expect(trigger).toHaveAttribute("aria-expanded", "true");
	await expect(list).toBeVisible();
	await expect(trigger).toHaveAttribute(
		"aria-activedescendant",
		await options.nth(selectedIndex).getAttribute("id"),
	);

	await combobox.evaluate((element) => {
		element.addEventListener(
			"combobox-change",
			(event) => {
				element.dataset.lastChange = `${event.detail.value}|${event.detail.label}`;
			},
			{ once: true },
		);
	});

	await options.nth(targetIndex).click();
	await expect(trigger).toHaveAttribute("aria-expanded", "false");
	await expect(trigger).toContainText(targetLabel);
	await expect(options.nth(targetIndex)).toHaveAttribute("aria-selected", "true");
	if (targetIndex !== selectedIndex) {
		await expect(options.nth(selectedIndex)).toHaveAttribute("aria-selected", "false");
	}
	await expect(hiddenInput).toHaveValue(targetValue);
	await expect(combobox).toHaveAttribute("data-last-change", `${targetValue}|${targetLabel}`);
});

test("keyboard navigation moves through options and supports Escape and typeahead", async ({
	page,
}) => {
	await page.goto(componentPath);

	const combobox = page.locator("[data-combobox]").first();
	const trigger = combobox.locator("[data-combobox-trigger]");
	const list = combobox.locator("[data-combobox-list]");
	const options = list.locator("[role='option']");
	const optionCount = await options.count();
	expect(optionCount).toBeGreaterThan(0);
	const selectedIndex = await options.evaluateAll((elements) =>
		elements.findIndex((option) => option.getAttribute("aria-selected") === "true"),
	);
	expect(selectedIndex).toBeGreaterThanOrEqual(0);
	const nextIndex = (selectedIndex + 1) % optionCount;
	const selectedOptionId = await options.nth(selectedIndex).getAttribute("id");
	const nextOptionId = await options.nth(nextIndex).getAttribute("id");
	const optionLabels = (await options.allTextContents()).map((label) => label.trim());
	const nextOptionLabel = optionLabels[nextIndex];
	const typeaheadCharacter = nextOptionLabel.charAt(0).toLocaleLowerCase();
	const typeaheadIndex = Array.from(
		{ length: optionCount },
		(_, offset) => (nextIndex + 1 + offset) % optionCount,
	).find((index) => optionLabels[index].toLocaleLowerCase().startsWith(typeaheadCharacter));

	await trigger.focus();
	await page.keyboard.press("ArrowDown");
	await expect(list).toBeVisible();
	await expect(trigger).toHaveAttribute("aria-activedescendant", selectedOptionId);

	await page.keyboard.press("ArrowDown");
	await expect(trigger).toHaveAttribute("aria-activedescendant", nextOptionId);

	await page.keyboard.press("Enter");
	await expect(trigger).toContainText(nextOptionLabel);
	await expect(list).toBeHidden();
	await expect(options.nth(nextIndex)).toHaveAttribute("aria-selected", "true");

	await page.keyboard.press(typeaheadCharacter);
	await expect(list).toBeVisible();
	await expect(trigger).toHaveAttribute(
		"aria-activedescendant",
		await options.nth(typeaheadIndex).getAttribute("id"),
	);

	await page.keyboard.press("Escape");
	await expect(list).toBeHidden();
	await expect(trigger).toContainText(nextOptionLabel);
});

test("closing the list clears the typeahead query", async ({ page }) => {
	await page.goto(componentPath);

	const trigger = page.locator("[data-combobox-trigger]").first();
	const list = page.locator("[data-combobox-list]").first();
	const options = list.locator("[role='option']");
	const appleId = await options.nth(0).getAttribute("id");
	const bananaId = await options.nth(2).getAttribute("id");

	await trigger.focus();
	await page.keyboard.press("b");
	await expect(trigger).toHaveAttribute("aria-activedescendant", bananaId);

	await page.keyboard.press("Escape");
	await expect(list).toBeHidden();

	await page.keyboard.press("ArrowDown");
	await expect(trigger).toHaveAttribute("aria-activedescendant", appleId);
	await page.keyboard.press("l");
	await expect(trigger).toHaveAttribute("aria-activedescendant", appleId);
});
