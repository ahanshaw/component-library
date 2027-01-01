export function initAlerts(root = document) {
	root.querySelectorAll("[data-alert]").forEach((alert) => {
		if (alert.dataset.alertInitialized) return;

		const dismissButton = alert.querySelector("[data-alert-dismiss]");
		const alertKey = alert.dataset.alertKey?.trim();
		if (!dismissButton || !alertKey) {
			throw new Error("Each alert needs a dismiss button and a unique data-alert-key.");
		}

		const storageKey = `component-library:alert-dismissed:${alertKey}`;
		let storageAvailable = true;
		const handleStorageError = (error) => {
			if (error?.name !== "SecurityError" && error?.name !== "QuotaExceededError") {
				throw error;
			}

			storageAvailable = false;
			console.warn(
				`Alert dismissal persistence is unavailable for "${alertKey}".`,
				error,
			);
		};

		let dismissed = false;
		try {
			dismissed = window.sessionStorage.getItem(storageKey) === "true";
		} catch (error) {
			handleStorageError(error);
		}

		alert.hidden = dismissed;
		alert.dataset.alertInitialized = "true";

		dismissButton.addEventListener("click", () => {
			if (storageAvailable) {
				try {
					window.sessionStorage.setItem(storageKey, "true");
				} catch (error) {
					handleStorageError(error);
				}
			}

			alert.hidden = true;
		});
	});
}

initAlerts();
