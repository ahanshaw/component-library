export function initTables(root = document) {
	root.querySelectorAll("[data-table]").forEach((component) => {
		if (component.dataset.tableInitialized) return;

		const scrollRegion = component.querySelector("[data-table-scroll]");
		const table = scrollRegion?.querySelector("table");

		if (!scrollRegion || !table) {
			throw new Error("Each table component needs a scroll region containing a table.");
		}

		component.dataset.tableInitialized = "true";

		const updateScrollFocus = () => {
			if (scrollRegion.scrollWidth > scrollRegion.clientWidth) {
				scrollRegion.tabIndex = 0;
			} else {
				scrollRegion.removeAttribute("tabindex");
			}
		};

		updateScrollFocus();

		const resizeObserver = new ResizeObserver(updateScrollFocus);
		resizeObserver.observe(scrollRegion);
		resizeObserver.observe(table);
	});
}

initTables();
