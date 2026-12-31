export function initModals(root = document) {
	const triggerRoot = root.ownerDocument ?? root;

	root.querySelectorAll("[data-modal]").forEach((modal) => {
		if (modal.dataset.modalInitialized) return;

		const dialog = modal.querySelector("[data-modal-dialog]");
		const closeButtons = dialog?.querySelectorAll("[data-modal-close]");
		const triggers = dialog?.id
			? Array.from(triggerRoot.querySelectorAll("[data-modal-open]")).filter(
					(trigger) => trigger.getAttribute("aria-controls") === dialog.id,
				)
			: [];

		if (!dialog || !dialog.id || !triggers.length || !closeButtons?.length) {
			throw new Error(
				"Each modal needs a dialog with an id, matching opener(s), and a close button.",
			);
		}

		modal.dataset.modalInitialized = "true";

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

initModals();
