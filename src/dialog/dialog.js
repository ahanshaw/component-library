export function initDialogs(root = document) {
	const triggerRoot = root.ownerDocument ?? root;

	root.querySelectorAll("[data-dialog]").forEach((dialogComponent) => {
		if (dialogComponent.dataset.dialogInitialized) return;

		const dialog = dialogComponent.querySelector("[data-dialog-element]");
		const closeButtons = dialog?.querySelectorAll("[data-dialog-close]");
		const triggers = dialog?.id
			? Array.from(triggerRoot.querySelectorAll("[data-dialog-open]")).filter(
					(trigger) => trigger.getAttribute("aria-controls") === dialog.id,
				)
			: [];

		if (!dialog || !dialog.id || !triggers.length || !closeButtons?.length) {
			throw new Error(
				"Each dialog needs an id, matching opener(s), and a close button.",
			);
		}

		dialogComponent.dataset.dialogInitialized = "true";

		triggers.forEach((trigger) => {
			trigger.addEventListener("click", () => {
				if (!dialog.open) dialog.showModal();
			});
		});

		closeButtons.forEach((button) => {
			button.addEventListener("click", () => dialog.close());
		});

		dialog.addEventListener("click", (event) => {
			if (event.target === dialog) dialog.close();
		});

		dialog.addEventListener("close", () => {
			dialog.querySelectorAll("video, audio").forEach((media) => media.pause());
		});
	});
}

initDialogs();
