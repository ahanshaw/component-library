document.querySelectorAll("[data-tabs]").forEach((tabsComponent) => {
	const tablist = tabsComponent.querySelector('[role="tablist"]');
	const toggle = tabsComponent.querySelector("[data-tabs-toggle]");
	const currentTabLabel = tabsComponent.querySelector("[data-tabs-current-tab]");

	if (!tablist || !toggle || !currentTabLabel) {
		throw new Error("Each tabs component needs a tablist and accordion toggle.");
	}

	const tabs = Array.from(tablist.querySelectorAll('[role="tab"]'));
	const panels = Array.from(tabsComponent.querySelectorAll('[role="tabpanel"]'));

	if (tabs.length === 0 || tabs.length !== panels.length) {
		throw new Error("Each tab needs a corresponding panel.");
	}

	const tabPanels = tabs.map((tab) => {
		const panelId = tab.getAttribute("aria-controls");
		const panel = panels.find((candidate) => candidate.id === panelId);

		if (!tab.id || !panel || panel.getAttribute("aria-labelledby") !== tab.id) {
			throw new Error("Tab and panel IDs must reference each other.");
		}

		return panel;
	});

	const selectedIndex = tabs.findIndex((tab) => tab.getAttribute("aria-selected") === "true");
	if (selectedIndex === -1) {
		throw new Error("Each tabs component needs one initially selected tab.");
	}

	let currentIndex = selectedIndex;

	const setActiveTab = (activeIndex, moveFocus = false) => {
		currentIndex = activeIndex;

		tabs.forEach((tab, index) => {
			const active = index === activeIndex;
			tab.setAttribute("aria-selected", String(active));
			tab.tabIndex = active ? 0 : -1;
			tabPanels[index].hidden = !active;
		});

		const activeLabel = tabs[activeIndex].textContent.trim();
		currentTabLabel.textContent = activeLabel;
		toggle.setAttribute("aria-label", `Choose tab. Current tab: ${activeLabel}`);

		if (moveFocus) tabs[activeIndex].focus();
	};

	const updateLayout = () => {
		const wasExpanded = tabsComponent.classList.contains("tabs--expanded");
		const toggleWasFocused = document.activeElement === toggle;
		tabsComponent.classList.remove("tabs--expanded");

		const overflowing = tablist.scrollWidth > tabsComponent.clientWidth;
		tabsComponent.classList.toggle("tabs--accordion", overflowing);
		tablist.setAttribute("aria-orientation", overflowing ? "vertical" : "horizontal");
		toggle.hidden = !overflowing;

		if (overflowing && wasExpanded) {
			tabsComponent.classList.add("tabs--expanded");
		} else if (!overflowing && toggleWasFocused) {
			tabs[currentIndex].focus();
		}

		toggle.setAttribute("aria-expanded", String(overflowing && wasExpanded));
	};

	setActiveTab(selectedIndex);
	updateLayout();

	const resizeObserver = new ResizeObserver(updateLayout);
	resizeObserver.observe(tabsComponent);
	resizeObserver.observe(tablist);

	toggle.addEventListener("click", () => {
		const expanded = toggle.getAttribute("aria-expanded") === "true";
		tabsComponent.classList.toggle("tabs--expanded", !expanded);
		toggle.setAttribute("aria-expanded", String(!expanded));
	});

	tabs.forEach((tab, index) => {
		tab.addEventListener("click", () => {
			setActiveTab(index);

			if (tabsComponent.classList.contains("tabs--accordion")) {
				tabsComponent.classList.remove("tabs--expanded");
				toggle.setAttribute("aria-expanded", "false");
				toggle.focus();
			}
		});

		tab.addEventListener("keydown", (event) => {
			if (event.key === "Escape" && tabsComponent.classList.contains("tabs--expanded")) {
				event.preventDefault();
				tabsComponent.classList.remove("tabs--expanded");
				toggle.setAttribute("aria-expanded", "false");
				toggle.focus();
				return;
			}

			const vertical = tablist.getAttribute("aria-orientation") === "vertical";
			let nextIndex;

			if (event.key === "Home") {
				nextIndex = 0;
			} else if (event.key === "End") {
				nextIndex = tabs.length - 1;
			} else if (event.key === (vertical ? "ArrowDown" : "ArrowRight")) {
				nextIndex = (index + 1) % tabs.length;
			} else if (event.key === (vertical ? "ArrowUp" : "ArrowLeft")) {
				nextIndex = (index - 1 + tabs.length) % tabs.length;
			} else {
				return;
			}

			event.preventDefault();
			setActiveTab(nextIndex, true);
		});
	});
});
