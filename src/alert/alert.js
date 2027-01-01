export function initAlerts(root = document) {
	root.querySelectorAll("[data-alert]").forEach((alert) => {
		if (alert.dataset.alertInitialized) return;

		const dismissButton = alert.querySelector("[data-alert-dismiss]");
		const alertKey = alert.dataset.alertKey?.trim();
		if (!dismissButton || !alertKey) {
			throw new Error("Each alert needs a dismiss button and a unique data-alert-key.");
		}

		const storageKey = `component-library:alert-dismissed:${alertKey}`;
		alert.hidden = sessionStorage.getItem(storageKey) === "true";
		alert.dataset.alertInitialized = "true";

		dismissButton.addEventListener("click", () => {
			sessionStorage.setItem(storageKey, "true");
			alert.hidden = true;
		});
	});
}

initAlerts();
