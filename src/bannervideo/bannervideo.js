export function initBannerVideo(root = document) {
	root.querySelectorAll("[data-bannervideo]").forEach((banner) => {
		if (banner.dataset.bannerInitialized) return;
		banner.dataset.bannerInitialized = "true";

		const video = banner.querySelector("video[data-src]");
		const toggleBtn = banner.querySelector(".banner-button");
		if (!video) return;

		const dispatchPlaybackBlocked = (error) => {
			banner.dispatchEvent(
				new CustomEvent("banner-video-blocked", {
					bubbles: true,
					detail: { error, video },
				}),
			);
		};

		if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
			banner.dispatchEvent(new CustomEvent("banner-video-skipped", { bubbles: true }));
			return;
		}

		if (toggleBtn) {
			toggleBtn.addEventListener("click", async () => {
				if (video.paused) {
					try {
						await video.play();
					} catch (error) {
						dispatchPlaybackBlocked(error);
						return;
					}
				} else {
					video.pause();
				}

				const isPaused = video.paused;
				toggleBtn.setAttribute("aria-pressed", String(isPaused));
				toggleBtn.setAttribute(
					"aria-label",
					isPaused ? "Play background video" : "Pause background video",
				);
				toggleBtn.textContent = isPaused ? "Play" : "Pause";

				banner.dispatchEvent(
					new CustomEvent("banner-video-toggle", {
						bubbles: true,
						detail: { playing: !isPaused, video },
					}),
				);
			});
		}

		requestAnimationFrame(() => {
			video.src = video.dataset.src;
			video.load();

			video.addEventListener(
				"playing",
				() => {
					banner.classList.add("is-video-ready");
					if (toggleBtn) toggleBtn.hidden = false;

					banner.dispatchEvent(
						new CustomEvent("banner-video-ready", {
							bubbles: true,
							detail: { video },
						}),
					);
				},
				{ once: true },
			);

			video.play().catch(dispatchPlaybackBlocked);
		});
	});
}

initBannerVideo();
