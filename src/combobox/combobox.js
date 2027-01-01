export function initComboboxes(root = document) {
	root.querySelectorAll("[data-combobox]").forEach((combobox) => {
		if (combobox.dataset.comboboxInitialized) return;

		const trigger = combobox.querySelector("[data-combobox-trigger]");
		const valueLabel = combobox.querySelector("[data-combobox-current-value]");
		const hiddenInput = combobox.querySelector("[data-combobox-input]");
		const list = combobox.querySelector("[data-combobox-list]");
		const options = Array.from(list?.querySelectorAll("[data-combobox-option]") ?? []);
		const selectedOptions = options.filter(
			(option) => option.getAttribute("aria-selected") === "true",
		);

		if (
			!trigger ||
			!valueLabel ||
			!hiddenInput ||
			!list ||
			!list.id ||
			trigger.getAttribute("aria-controls") !== list.id ||
			options.length === 0 ||
			options.some((option) => !option.id || !option.hasAttribute("data-value")) ||
			selectedOptions.length !== 1
		) {
			throw new Error(
				"Each combobox needs a trigger, listbox, value input, and selected option.",
			);
		}

		combobox.dataset.comboboxInitialized = "true";

		let selectedIndex = options.indexOf(selectedOptions[0]);
		let activeIndex = selectedIndex;
		let typeahead = "";
		let typeaheadTimeout = 0;

		const closeList = () => {
			list.hidden = true;
			trigger.setAttribute("aria-expanded", "false");
			trigger.removeAttribute("aria-activedescendant");
			options.forEach((option) => option.removeAttribute("data-active"));
			typeahead = "";
			window.clearTimeout(typeaheadTimeout);
			typeaheadTimeout = 0;
		};

		const setActiveOption = (index) => {
			activeIndex = index;
			trigger.setAttribute("aria-activedescendant", options[index].id);
			options.forEach((option, optionIndex) => {
				option.dataset.active = String(optionIndex === index);
			});
			options[index].scrollIntoView({ block: "nearest" });
		};

		const openList = (index = selectedIndex) => {
			list.hidden = false;
			trigger.setAttribute("aria-expanded", "true");
			setActiveOption(index);
		};

		const selectOption = (index) => {
			selectedIndex = index;
			const selectedOption = options[index];
			const value = selectedOption.dataset.value;
			const label = selectedOption.textContent.trim();

			options.forEach((option, optionIndex) => {
				option.setAttribute("aria-selected", String(optionIndex === index));
			});
			valueLabel.textContent = label;
			hiddenInput.value = value;
			closeList();

			combobox.dispatchEvent(
				new CustomEvent("combobox-change", {
					bubbles: true,
					detail: { value, label },
				}),
			);
		};

		const findMatchingOption = (query, fromIndex) => {
			for (let offset = 1; offset <= options.length; offset += 1) {
				const index = (fromIndex + offset) % options.length;
				if (options[index].textContent.trim().toLocaleLowerCase().startsWith(query)) {
					return index;
				}
			}

			return -1;
		};

		trigger.addEventListener("click", () => {
			if (list.hidden) openList();
			else closeList();
		});

		trigger.addEventListener("keydown", (event) => {
			if (event.key === "Tab") {
				closeList();
				return;
			}

			if (event.key === "Escape" && !list.hidden) {
				event.preventDefault();
				closeList();
				return;
			}

			if (event.key === "ArrowDown" || event.key === "ArrowUp") {
				event.preventDefault();
				if (list.hidden) {
					openList();
				} else {
					const direction = event.key === "ArrowDown" ? 1 : -1;
					setActiveOption((activeIndex + direction + options.length) % options.length);
				}
				return;
			}

			if (event.key === "Home" || event.key === "End") {
				event.preventDefault();
				openList(event.key === "Home" ? 0 : options.length - 1);
				return;
			}

			if (event.key === "Enter" || event.key === " ") {
				event.preventDefault();
				if (list.hidden) openList();
				else selectOption(activeIndex);
				return;
			}

			if (event.key.length === 1 && !event.altKey && !event.ctrlKey && !event.metaKey) {
				const character = event.key.toLocaleLowerCase();
				const nextQuery = typeahead + character;
				let matchIndex = findMatchingOption(nextQuery, activeIndex);

				if (matchIndex === -1 && typeahead) {
					typeahead = character;
					matchIndex = findMatchingOption(typeahead, activeIndex);
				} else {
					typeahead = nextQuery;
				}

				window.clearTimeout(typeaheadTimeout);
				typeaheadTimeout = window.setTimeout(() => {
					typeahead = "";
					typeaheadTimeout = 0;
				}, 700);

				if (matchIndex !== -1) {
					if (list.hidden) openList(matchIndex);
					else setActiveOption(matchIndex);
				}
			}
		});

		options.forEach((option, index) => {
			option.addEventListener("pointermove", () => setActiveOption(index));
			option.addEventListener("click", () => selectOption(index));
		});

		document.addEventListener("pointerdown", (event) => {
			if (!combobox.contains(event.target)) closeList();
		});
	});
}

initComboboxes();
