import { expect, test } from "@playwright/test";

const componentPath = process.env.BANNERVIDEO_TEST_PATH ?? "/src/bannervideo/preview.html";

test("banner loads fallback image for LCP, swaps to video, and fires custom event", async ({
	page,
	browserName,
}) => {
	await page.addInitScript(() => {
		window.__vitals = { lcp: 0, lcpElement: null, cls: 0 };
		window.__events = [];

		document.addEventListener("banner-video-ready", (e) => {
			window.__events.push({
				type: e.type,
				hasVideoDetail: Boolean(e.detail?.video),
			});
		});

		if ("PerformanceObserver" in window) {
			new PerformanceObserver((list) => {
				const entries = list.getEntries();
				const last = entries[entries.length - 1];
				window.__vitals.lcp = Math.round(last.startTime);
				window.__vitals.lcpElement = last.element?.tagName || null;
			}).observe({ type: "largest-contentful-paint", buffered: true });

			new PerformanceObserver((list) => {
				for (const entry of list.getEntries()) {
					if (!entry.hadRecentInput) {
						window.__vitals.cls += entry.value;
					}
				}
			}).observe({ type: "layout-shift", buffered: true });
		}
	});

	await page.goto(componentPath);

	const banner = page.locator("[data-bannervideo]").first();
	const video = banner.locator("video");
	const button = banner.locator(".banner-button");

	await expect(banner).toHaveClass(/is-video-ready/);
	await expect(video).toHaveCSS("opacity", "1");
	await expect(button).toBeVisible();

	await expect
		.poll(() => page.evaluate(() => window.__events))
		.toContainEqual({
			type: "banner-video-ready",
			hasVideoDetail: true,
		});

	if (browserName === "chromium") {
		await expect.poll(() => page.evaluate(() => window.__vitals.lcpElement)).toBe("IMG");

		const vitals = await page.evaluate(() => window.__vitals);
		expect(vitals.lcp).toBeLessThan(2500);
		expect(vitals.cls).toBeLessThan(0.01);
	}
});

test("banner play/pause button toggles playback via keyboard and click, updating ARIA states", async ({
	page,
}) => {
	await page.addInitScript(() => {
		window.__toggleEvents = [];
		document.addEventListener("banner-video-toggle", (e) => {
			window.__toggleEvents.push(e.detail.playing);
		});
	});

	await page.goto(componentPath);

	const banner = page.locator("[data-bannervideo]").first();
	const video = banner.locator("video");
	const button = banner.locator(".banner-button");

	await expect(banner).toHaveClass(/is-video-ready/);
	await expect(button).toHaveAttribute("aria-pressed", "false");
	await expect(button).toHaveAccessibleName("Pause background video");

	await button.focus();
	await page.keyboard.press("Enter");

	await expect(button).toHaveAttribute("aria-pressed", "true");
	await expect(button).toHaveAccessibleName("Play background video");
	await expect(button).toHaveText("Play");
	await expect.poll(() => video.evaluate((v) => v.paused)).toBe(true);

	await button.click();

	await expect(button).toHaveAttribute("aria-pressed", "false");
	await expect(button).toHaveAccessibleName("Pause background video");
	await expect(button).toHaveText("Pause");
	await expect.poll(() => video.evaluate((v) => v.paused)).toBe(false);

	await expect.poll(() => page.evaluate(() => window.__toggleEvents)).toEqual([false, true]);
});

test("banner reports failed manual playback without changing the paused button state", async ({
	page,
}) => {
	await page.addInitScript(() => {
		window.__playbackErrors = [];
		document.addEventListener("banner-video-blocked", (event) => {
			window.__playbackErrors.push(event.detail?.error?.name);
		});
	});

	await page.goto(componentPath);

	const banner = page.locator("[data-bannervideo]").first();
	const video = banner.locator("video");
	const button = banner.locator(".banner-button");

	await expect(banner).toHaveClass(/is-video-ready/);
	await button.click();
	await expect(button).toHaveText("Play");
	await expect(button).toHaveAttribute("aria-pressed", "true");

	await video.evaluate((element) => {
		element.play = () => Promise.reject(new DOMException("Playback failed", "NotAllowedError"));
	});
	await button.click();

	await expect(button).toHaveText("Play");
	await expect(button).toHaveAttribute("aria-pressed", "true");
	await expect.poll(() => page.evaluate(() => window.__playbackErrors)).toEqual([
		"NotAllowedError",
	]);
});

test("banner respects prefers-reduced-motion by skipping video and keeping button hidden", async ({
	page,
}) => {
	await page.emulateMedia({ reducedMotion: "reduce" });
	await page.addInitScript(() => {
		window.__skipped = false;
		document.addEventListener("banner-video-skipped", () => {
			window.__skipped = true;
		});
	});

	await page.goto(componentPath);

	const banner = page.locator("[data-bannervideo]").first();
	const video = banner.locator("video");
	const button = banner.locator(".banner-button");

	await expect(banner).not.toHaveClass(/is-video-ready/);
	await expect(video).not.toHaveAttribute("src");
	await expect(button).toBeHidden();
	await expect.poll(() => page.evaluate(() => window.__skipped)).toBe(true);
});

test("banner keeps fallback image and hides button when autoplay is blocked", async ({ page }) => {
	await page.addInitScript(() => {
		window.__blocked = false;
		document.addEventListener("banner-video-blocked", () => {
			window.__blocked = true;
		});

		HTMLMediaElement.prototype.play = () =>
			Promise.reject(new DOMException("Autoplay blocked", "NotAllowedError"));
	});

	await page.goto(componentPath);

	const banner = page.locator("[data-bannervideo]").first();
	const button = banner.locator(".banner-button");

	await expect.poll(() => page.evaluate(() => window.__blocked)).toBe(true);
	await expect(banner).not.toHaveClass(/is-video-ready/);
	await expect(button).toBeHidden();
});
