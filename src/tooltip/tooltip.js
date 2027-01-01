export function initTooltips(root = document) {
	root.querySelectorAll("[data-tooltip]").forEach((tooltip) => {
		if (tooltip.dataset.tooltipInitialized) return;

		const trigger = tooltip.querySelector("[data-tooltip-trigger]");
		const content = tooltip.querySelector("[data-tooltip-content]");
		const describedBy = trigger?.getAttribute("aria-describedby")?.split(/\s+/) ?? [];

		if (!trigger || !content || !content.id || !describedBy.includes(content.id)) {
			throw new Error("Each tooltip needs a trigger that describes its tooltip content.");
		}

		tooltip.dataset.tooltipInitialized = "true";

		let pointerOver = false;
		let triggerFocused = false;
		let touchOpen = false;
		let dismissed = false;
		let hideTimeout = 0;

		const updatePosition = () => {
			if (content.hidden) return;

			const triggerBounds = trigger.getBoundingClientRect();
			const contentBounds = content.getBoundingClientRect();
			const gap = 4;
			const roomAbove = triggerBounds.top - gap;
			const roomBelow = window.innerHeight - triggerBounds.bottom - gap;
			const vertical =
				roomAbove < contentBounds.height && roomBelow > roomAbove ? "bottom" : "top";

			content.dataset.placement = `${vertical}-center`;

			const centeredBounds = content.getBoundingClientRect();
			let horizontal = "center";

			if (centeredBounds.left < 8) {
				horizontal = "start";
			} else if (centeredBounds.right > window.innerWidth - 8) {
				horizontal = "end";
			}

			content.dataset.placement = `${vertical}-${horizontal}`;

			const placedBounds = content.getBoundingClientRect();
			const triggerCenter = triggerBounds.left + triggerBounds.width / 2;
			const arrowPosition = Math.min(
				Math.max(triggerCenter - placedBounds.left, 8),
				placedBounds.width - 8,
			);
			content.style.setProperty("--tooltip-arrow-position", `${arrowPosition}px`);
		};

		const updateVisibility = () => {
			content.hidden = dismissed || (!pointerOver && !triggerFocused && !touchOpen);
			if (!content.hidden) updatePosition();
		};

		tooltip.addEventListener("pointerdown", (event) => {
			if (event.pointerType !== "touch" || !trigger.contains(event.target)) return;

			window.clearTimeout(hideTimeout);
			hideTimeout = 0;
			touchOpen = !touchOpen;
			dismissed = !touchOpen;
			updateVisibility();
		});

		document.addEventListener("pointerdown", (event) => {
			if (event.pointerType !== "touch" || !touchOpen || tooltip.contains(event.target)) return;

			touchOpen = false;
			dismissed = true;
			updateVisibility();
		});

		tooltip.addEventListener("pointerenter", () => {
			window.clearTimeout(hideTimeout);
			hideTimeout = 0;
			dismissed = false;
			pointerOver = true;
			updateVisibility();
		});

		tooltip.addEventListener("pointerleave", () => {
			pointerOver = false;
			if (triggerFocused) {
				updateVisibility();
				return;
			}

			hideTimeout = window.setTimeout(() => {
				hideTimeout = 0;
				if (!pointerOver && !triggerFocused) {
					dismissed = false;
					updateVisibility();
				}
			}, 120);
		});

		tooltip.addEventListener("focusin", () => {
			window.clearTimeout(hideTimeout);
			hideTimeout = 0;
			dismissed = false;
			triggerFocused = true;
			updateVisibility();
		});

		tooltip.addEventListener("focusout", (event) => {
			triggerFocused = tooltip.contains(event.relatedTarget);
			if (!pointerOver && !triggerFocused) {
				window.clearTimeout(hideTimeout);
				hideTimeout = 0;
				dismissed = false;
			}
			updateVisibility();
		});

		tooltip.addEventListener("keydown", (event) => {
			if (event.key !== "Escape" || content.hidden) return;

			dismissed = true;
			updateVisibility();
		});

		let positionFrame = 0;
		const schedulePositionUpdate = () => {
			if (content.hidden || positionFrame) return;

			positionFrame = requestAnimationFrame(() => {
				positionFrame = 0;
				updatePosition();
			});
		};

		window.addEventListener("resize", schedulePositionUpdate);
		window.addEventListener("scroll", schedulePositionUpdate, true);
	});
}

initTooltips();
