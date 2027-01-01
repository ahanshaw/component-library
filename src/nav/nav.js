function initNav() {
	const nav = document.querySelector("[data-nav]");
	if (!nav) return;

	const menuToggle = nav.querySelector("[data-nav-toggle]");
	const menuToggleLabel = menuToggle?.querySelector("[data-nav-toggle-label]");
	const menu = nav.querySelector("[data-nav-menu]");

	if (!menuToggle || !menuToggleLabel || !menu) {
		throw new Error("Navigation needs a menu toggle, toggle label, and menu.");
	}

	if (!menu.id || menuToggle.getAttribute("aria-controls") !== menu.id) {
		throw new Error("The navigation toggle aria-controls must match the menu id.");
	}

	const breakpoint = getComputedStyle(nav).getPropertyValue("--nav-breakpoint").trim();
	if (!breakpoint) {
		throw new Error("Navigation styles must define --nav-breakpoint.");
	}

	const mobileBreakpoint = window.matchMedia(`(max-width: ${breakpoint})`);
	const dropdowns = Array.from(nav.querySelectorAll("[data-nav-dropdown]")).map((item) => {
		const trigger = item.querySelector("[data-nav-dropdown-trigger]");
		const submenu = item.querySelector("[data-nav-submenu]");

		if (!trigger || !submenu) {
			throw new Error("Each navigation dropdown needs a trigger and submenu.");
		}

		if (!submenu.id || trigger.getAttribute("aria-controls") !== submenu.id) {
			throw new Error("A dropdown trigger aria-controls must match its submenu id.");
		}

		return { item, trigger, submenu };
	});

	const setDropdownOpen = ({ trigger, submenu }, open) => {
		trigger.setAttribute("aria-expanded", String(open));
		submenu.hidden = !open;
	};

	const closeDropdowns = () => {
		dropdowns.forEach((dropdown) => setDropdownOpen(dropdown, false));
	};

	const setMenuOpen = (open) => {
		const expanded = mobileBreakpoint.matches && open;
		menuToggle.setAttribute("aria-expanded", String(expanded));
		menuToggleLabel.textContent = expanded ? "Close navigation" : "Open navigation";
		menu.hidden = mobileBreakpoint.matches && !expanded;

		if (!expanded) closeDropdowns();
	};

	dropdowns.forEach((dropdown) => {
		const { item, trigger } = dropdown;
		let lastPointerType = null;
		setDropdownOpen(dropdown, false);

		trigger.addEventListener("pointerdown", (event) => {
			lastPointerType = event.pointerType;
		});

		trigger.addEventListener("pointercancel", () => {
			lastPointerType = null;
		});

		trigger.addEventListener("click", () => {
			const isOpen = trigger.getAttribute("aria-expanded") === "true";
			const open = !mobileBreakpoint.matches && lastPointerType === "mouse" ? true : !isOpen;
			lastPointerType = null;
			if (open) closeDropdowns();
			setDropdownOpen(dropdown, open);
		});

		item.addEventListener("pointerenter", (event) => {
			if (!mobileBreakpoint.matches && event.pointerType === "mouse") {
				setDropdownOpen(dropdown, true);
			}
		});

		item.addEventListener("pointerleave", (event) => {
			if (!mobileBreakpoint.matches && event.pointerType === "mouse") {
				setDropdownOpen(dropdown, false);
			}
		});

		item.addEventListener("focusout", (event) => {
			if (!item.contains(event.relatedTarget)) {
				setDropdownOpen(dropdown, false);
			}
		});
	});

	menuToggle.addEventListener("click", () => {
		const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
		setMenuOpen(!isOpen);
	});

	nav.addEventListener("focusout", (event) => {
		if (mobileBreakpoint.matches && !nav.contains(event.relatedTarget)) {
			setMenuOpen(false);
		}
	});

	document.addEventListener("pointerdown", (event) => {
		if (!nav.contains(event.target)) {
			if (mobileBreakpoint.matches) {
				setMenuOpen(false);
			} else {
				closeDropdowns();
			}
		}
	});

	nav.addEventListener("keydown", (event) => {
		if (event.key !== "Escape") return;

		const activeDropdown = dropdowns.find(
			({ item, trigger }) =>
				trigger.getAttribute("aria-expanded") === "true" &&
				item.contains(document.activeElement),
		);

		if (activeDropdown) {
			setDropdownOpen(activeDropdown, false);
			activeDropdown.trigger.focus();
			event.preventDefault();
		} else if (
			mobileBreakpoint.matches &&
			menuToggle.getAttribute("aria-expanded") === "true"
		) {
			setMenuOpen(false);
			menuToggle.focus();
			event.preventDefault();
		}
	});

	mobileBreakpoint.addEventListener("change", () => setMenuOpen(false));
	setMenuOpen(false);
}

initNav();
