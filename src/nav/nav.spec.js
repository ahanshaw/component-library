import { expect, test } from '@playwright/test';

const componentPath = process.env.NAV_TEST_PATH ?? '/src/nav/preview.html';

async function getBreakpoint(page) {
  return page.locator('[data-nav]').evaluate((nav) =>
    Number.parseFloat(getComputedStyle(nav).getPropertyValue('--nav-breakpoint'))
  );
}

test.describe('navigation dropdowns', () => {
  test('opens on mouse hover and closes when the pointer leaves its parent', async ({ page }) => {
    await page.goto(componentPath);
    const breakpoint = await getBreakpoint(page);
    await page.setViewportSize({ width: Math.ceil(breakpoint) + 1, height: 800 });

    const dropdown = page.locator('[data-nav-dropdown]');
    const trigger = dropdown.locator('[data-nav-dropdown-trigger]');
    const submenu = dropdown.locator('[data-nav-submenu]');

    await dropdown.hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(submenu).toBeVisible();

    await page.locator('h1').hover();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(submenu).toBeHidden();
  });

  test('opens with Enter and Space and closes when focus leaves its parent', async ({ page }) => {
    await page.goto(componentPath);
    const breakpoint = await getBreakpoint(page);
    await page.setViewportSize({ width: Math.ceil(breakpoint) + 1, height: 800 });

    const dropdown = page.locator('[data-nav-dropdown]');
    const trigger = dropdown.locator('[data-nav-dropdown-trigger]');
    const submenu = dropdown.locator('[data-nav-submenu]');

    await trigger.focus();
    await page.keyboard.press('Enter');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(submenu).toBeVisible();

    await page.locator('[data-nav-menu] > li > a').last().focus();
    await expect(trigger).toHaveAttribute('aria-expanded', 'false');
    await expect(submenu).toBeHidden();

    await trigger.focus();
    await page.keyboard.press('Space');
    await expect(trigger).toHaveAttribute('aria-expanded', 'true');
    await expect(submenu).toBeVisible();
  });

  test('mobile menu and dropdown are controlled by accessible buttons', async ({ page }) => {
    await page.goto(componentPath);
    const breakpoint = await getBreakpoint(page);
    await page.setViewportSize({ width: Math.floor(breakpoint), height: 844 });

    const menuToggle = page.locator('[data-nav-toggle]');
    const menu = page.locator('[data-nav-menu]');
    const dropdownTrigger = page.locator('[data-nav-dropdown-trigger]');
    const submenu = page.locator('[data-nav-submenu]');

    await expect(menuToggle).toBeVisible();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(menu).toBeHidden();

    await menuToggle.click();
    await expect(menuToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(menu).toBeVisible();

    await dropdownTrigger.hover();
    await expect(dropdownTrigger).toHaveAttribute('aria-expanded', 'false');
    await expect(submenu).toBeHidden();

    await dropdownTrigger.click();
    await expect(dropdownTrigger).toHaveAttribute('aria-expanded', 'true');
    await expect(submenu).toBeVisible();

    await menuToggle.click();
    await expect(menu).toBeHidden();
    await expect(dropdownTrigger).toHaveAttribute('aria-expanded', 'false');
    await expect(submenu).toBeHidden();

    await page.setViewportSize({ width: Math.ceil(breakpoint) + 1, height: 844 });
    await expect(menuToggle).toBeHidden();
    await expect(menu).toBeVisible();
  });
});
