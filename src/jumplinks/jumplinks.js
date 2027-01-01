export function initJumpLinks(root = document) {
	root.querySelectorAll("[data-jumplinks]").forEach((component) => {
		if (component.dataset.jumplinksInitialized) return;

		const toggle = component.querySelector("[data-jumplinks-toggle]");
		const linkList = component.querySelector("[data-jumplinks-list]");
		const links = Array.from(linkList?.querySelectorAll("a[href]") ?? []);

		if (
			!toggle ||
			!linkList?.id ||
			toggle.getAttribute("aria-controls") !== linkList.id ||
			links.length === 0
		) {
			throw new Error(
				"Each jump links component needs a controlled list with at least one link.",
			);
		}

		component.dataset.jumplinksInitialized = "true";

		const setExpanded = (expanded) => {
			component.classList.toggle("jumplinks--expanded", expanded);
			toggle.setAttribute("aria-expanded", String(expanded));
		};

		const updateLayout = () => {
			const wasExpanded = component.classList.contains("jumplinks--expanded");
			component.classList.remove("jumplinks--expanded");

			const overflowing = linkList.scrollWidth > component.clientWidth;
			component.classList.toggle("jumplinks--accordion", overflowing);
			toggle.hidden = !overflowing;

			if (overflowing && (wasExpanded || linkList.contains(document.activeElement))) {
				component.classList.add("jumplinks--expanded");
			} else if (!overflowing && document.activeElement === toggle) {
				links[0].focus();
			}

			toggle.setAttribute(
				"aria-expanded",
				String(overflowing && component.classList.contains("jumplinks--expanded")),
			);
		};

		updateLayout();

		const resizeObserver = new ResizeObserver(updateLayout);
		resizeObserver.observe(component);
		resizeObserver.observe(linkList);

		toggle.addEventListener("click", () => {
			const expanded = toggle.getAttribute("aria-expanded") === "true";
			setExpanded(!expanded);
		});

		component.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && component.classList.contains("jumplinks--expanded")) {
				event.preventDefault();
				setExpanded(false);
				toggle.focus();
			}
		});

		component.addEventListener("focusout", (event) => {
			if (
				component.classList.contains("jumplinks--accordion") &&
				component.classList.contains("jumplinks--expanded") &&
				!component.contains(event.relatedTarget)
			) {
				setExpanded(false);
			}
		});

		document.addEventListener("pointerdown", (event) => {
			if (
				component.classList.contains("jumplinks--accordion") &&
				component.classList.contains("jumplinks--expanded") &&
				!component.contains(event.target)
			) {
				if (linkList.contains(document.activeElement)) toggle.focus();
				setExpanded(false);
			}
		});

		links.forEach((link) => {
			link.addEventListener("click", () => {
				if (!component.classList.contains("jumplinks--accordion")) return;

				setExpanded(false);

				const target = link.hash ? document.getElementById(link.hash.slice(1)) : null;
				if (target) {
					if (target.tabIndex < 0) target.setAttribute("tabindex", "-1");
					target.focus({ preventScroll: true });
				}
			});
		});
	});
}

initJumpLinks();
