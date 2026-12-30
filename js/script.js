document.addEventListener("DOMContentLoaded", function () {
	const formSignUp = document.querySelector(".signup");

	const errorText = document.querySelectorAll(".text-error");
	const pwHint = document.querySelector(".pw-hint");
	const inputGamer = document.querySelector(".gamer-sign");
	const emailInput = document.querySelector(".email-insertion");
	const passwordSubmission = document.querySelector(".password-insertion");
	const passwordConfirmation = document.querySelector(".password-confirmation");
	const panelMobile = document.querySelector(".steps-progress");
	const panelCount = document.querySelector(".status-panel__count");
	const checkBox = document.querySelector(".checkbox");
	const strengthText = document.querySelector(".pw-strength-text");
	const signUpSection = document.querySelector(".sign-up-section");
	const bars = document.querySelectorAll(".bar");
	const successButton = document.querySelector(".success-view__button");
	const successTitle = document.querySelector(".success-view__title");
	const successCallsign = document.querySelector(".success-view__callsign");

	const gamerTick = inputGamer
		.closest(".input-wrap")
		.querySelector(".tick-icon");
	const emailTick = emailInput
		.closest(".input-wrap")
		.querySelector(".tick-icon");
	const passwordTick = passwordSubmission
		.closest(".input-wrap")
		.querySelector(".tick-icon");
	const confirmTick = passwordConfirmation
		.closest(".input-wrap")
		.querySelector(".tick-icon");

	const msg = (i) => errorText[i].querySelector(".error-message");

	function validateName(v) {
		return /^[A-Za-z0-9_-]+$/.test(v);
	}
	function validateEmail(v) {
		return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
	}
	function validatePassword(v) {
		return v.length >= 8;
	}

	const statusValue = (field) =>
		document.querySelector(`[data-field="${field}"] .status-list__value`);

	let submitAttempted = false;
	const sticky = {
		callsign: false,
		email: false,
		password: false,
		confirm: false
	};

	function setStatus(field, text, isError) {
		const el = statusValue(field);
		el.textContent = text;
		el.classList.toggle("error", isError);
	}

	function renderStatus(field, state, wording) {
		if (state === "ok") {
			sticky[field] = false;
			setStatus(field, "OK", false);
			return 1;
		}
		if (state === "error") {
			sticky[field] = true;
			setStatus(field, wording, true);
			return 0;
		}
		if (state === "empty" && (sticky[field] || submitAttempted)) {
			setStatus(field, wording, true);
			return 0;
		}
		setStatus(field, "Pending", false);
		return 0;
	}

	function updateStatus() {
		const gamer = inputGamer.value.trim();
		const email = emailInput.value.trim();
		const pw = passwordSubmission.value;
		const confirm = passwordConfirmation.value;
		let complete = 0;

		if (gamer === "")
			complete += renderStatus("callsign", "empty", "Too short");
		else if (gamer.length < 3)
			complete += renderStatus("callsign", "error", "Too short");
		else if (gamer.length > 20)
			complete += renderStatus("callsign", "error", "Too long");
		else if (!validateName(gamer))
			complete += renderStatus("callsign", "error", "Bad character");
		else complete += renderStatus("callsign", "ok");

		if (email === "") complete += renderStatus("email", "empty", "Malformed");
		else if (!validateEmail(email))
			complete += renderStatus("email", "error", "Malformed");
		else complete += renderStatus("email", "ok");

		if (pw === "") complete += renderStatus("password", "empty", "Too short");
		else if (pw.length < 8)
			complete += renderStatus("password", "error", "Too short");
		else complete += renderStatus("password", "ok");

		if (confirm === "")
			complete += renderStatus("confirm", "empty", "Mismatch");
		else if (confirm !== pw)
			complete += renderStatus("confirm", "error", "Mismatch");
		else if (pw.length < 8) complete += renderStatus("confirm", "pending");
		// matches, but the password row already carries the red
		else complete += renderStatus("confirm", "ok");

		if (checkBox.checked) {
			setStatus("terms", "OK", false);
			complete++;
		} else {
			setStatus("terms", "Required", submitAttempted);
		}

		panelCount.textContent = `${complete}/5 Ready`;
		panelMobile.textContent = `${complete}/5 ready`;
		panelCount.classList.toggle("has-progress", complete > 0);
		panelMobile.classList.toggle("has-progress", complete > 0);
	}

	[inputGamer, emailInput, passwordSubmission, passwordConfirmation].forEach(
		(input) => input.addEventListener("input", updateStatus)
	);
	checkBox.addEventListener("change", updateStatus);

	const strengthClasses = ["weak", "fair", "good", "strong"];
	const strengthLabels = ["", "WEAK", "FAIR", "GOOD", "STRONG"];

	function getStrength(pw) {
		if (pw.length < 8) return 0;

		let types = 0;
		if (/[a-z]/.test(pw)) types++;
		if (/[A-Z]/.test(pw)) types++;
		if (/\d/.test(pw)) types++;
		if (/[^A-Za-z0-9]/.test(pw)) types++;

		let level = 1;
		if (types >= 2) level = 2;
		if ((types >= 3 && pw.length >= 10) || (types >= 2 && pw.length >= 12))
			level = 3;
		if (types >= 3 && pw.length >= 12) level = 4;
		return level;
	}

	passwordSubmission.addEventListener("input", function () {
		bars.forEach((bar) =>
			bar.classList.remove("weak", "fair", "good", "strong")
		);
		strengthText.classList.remove("weak", "fair", "good", "strong", "show");
		strengthText.textContent = "";

		const level = getStrength(passwordSubmission.value);
		if (level === 0) return;

		bars.forEach((bar, i) => {
			if (i < level) bar.classList.add(strengthClasses[level - 1]);
		});
		strengthText.textContent = strengthLabels[level];
		strengthText.classList.add("show", strengthClasses[level - 1]);
	});

	inputGamer.addEventListener("input", function () {
		if (!inputGamer.classList.contains("error")) return;
		if (
			inputGamer.value.trim().length >= 3 &&
			validateName(inputGamer.value.trim())
		) {
			errorText[0].classList.remove("error");
			msg(0).textContent = "";
			inputGamer.classList.remove("error");
			gamerTick.classList.add("success");
		}
	});

	emailInput.addEventListener("input", function () {
		if (!emailInput.classList.contains("error")) return;
		if (
			emailInput.value.trim().length >= 5 &&
			validateEmail(emailInput.value.trim())
		) {
			errorText[1].classList.remove("error");
			msg(1).textContent = "";
			emailInput.classList.remove("error");
			emailTick.classList.add("success");
		}
	});

	passwordSubmission.addEventListener("input", function () {
		if (
			passwordConfirmation.classList.contains("error") &&
			passwordConfirmation.value !== "" &&
			passwordConfirmation.value === passwordSubmission.value
		) {
			passwordConfirmation.classList.remove("error");
			passwordConfirmation.setAttribute("aria-invalid", "false");
			errorText[2].classList.remove("error");
			msg(2).textContent = "";
			confirmTick.classList.add("success");
		}

		if (!passwordSubmission.classList.contains("error")) return;
		if (validatePassword(passwordSubmission.value.trim())) {
			passwordSubmission.classList.remove("error");
			pwHint.classList.remove("error");
			passwordTick.classList.add("success");
		}
	});

	passwordConfirmation.addEventListener("input", function () {
		if (!passwordConfirmation.classList.contains("error")) return;
		if (
			passwordConfirmation.value !== "" &&
			passwordConfirmation.value === passwordSubmission.value
		) {
			passwordConfirmation.classList.remove("error");
			passwordConfirmation.setAttribute("aria-invalid", "false");
			errorText[2].classList.remove("error");
			msg(2).textContent = "";
			confirmTick.classList.add("success");
		}
	});

	checkBox.addEventListener("change", function () {
		if (checkBox.checked) {
			checkBox.classList.remove("error");
			errorText[3].classList.remove("error");
		}
	});

	document.querySelectorAll(".eye-toggle").forEach((btn) => {
		btn.addEventListener("click", () => {
			const input = btn.closest(".input-wrap").querySelector("input");
			const showing = input.type === "password";
			input.type = showing ? "text" : "password";
			btn.querySelector(".eye-icon").classList.toggle("hide", showing);
			btn.querySelector(".eye-icon-off").classList.toggle("show", showing);
			btn.setAttribute("aria-pressed", String(showing));
			btn.setAttribute(
				"aria-label",
				showing ? "Hide password" : "Show password"
			);
		});
	});

	function resetForm() {
		formSignUp.reset();

		[
			inputGamer,
			emailInput,
			passwordSubmission,
			passwordConfirmation,
			checkBox
		].forEach((el) => {
			el.classList.remove("error");
			el.removeAttribute("aria-invalid");
		});
		errorText.forEach((el) => {
			el.classList.remove("error");
			const m = el.querySelector(".error-message");
			if (m) m.textContent = "";
		});
		pwHint.classList.remove("error");
		[gamerTick, emailTick, passwordTick, confirmTick].forEach((t) =>
			t.classList.remove("success")
		);

		bars.forEach((bar) => bar.classList.remove(...strengthClasses));
		strengthText.classList.remove(...strengthClasses, "show");
		strengthText.textContent = "";

		document.querySelectorAll(".eye-toggle").forEach((btn) => {
			btn.closest(".input-wrap").querySelector("input").type = "password";
			btn.querySelector(".eye-icon").classList.remove("hide");
			btn.querySelector(".eye-icon-off").classList.remove("show");
			btn.setAttribute("aria-pressed", "false");
			btn.setAttribute("aria-label", "Show password");
		});

		submitAttempted = false;
		Object.keys(sticky).forEach((k) => (sticky[k] = false));
		updateStatus();

		signUpSection.classList.remove("is-complete");
		inputGamer.focus();
	}

	if (successButton) successButton.addEventListener("click", resetForm);

	formSignUp.addEventListener("submit", function (e) {
		e.preventDefault();

		let isValid = true;

		if (inputGamer.value.trim().length < 3) {
			inputGamer.classList.add("error");
			msg(0).textContent = "Use at least 3 characters";
			errorText[0].classList.add("error");
			gamerTick.classList.remove("success");
			isValid = false;
		} else if (!validateName(inputGamer.value.trim())) {
			inputGamer.classList.add("error");
			errorText[0].classList.add("error");
			msg(0).textContent = "Enter a Callsign name";
			gamerTick.classList.remove("success");
			isValid = false;
		} else {
			errorText[0].classList.remove("error");
			msg(0).textContent = "";
			inputGamer.classList.remove("error");
			gamerTick.classList.add("success");
		}

		if (emailInput.value.trim().length < 5) {
			emailInput.classList.add("error");
			errorText[1].classList.add("error");
			msg(1).textContent = "Enter a valid email, like you@example.com";
			emailTick.classList.remove("success");
			isValid = false;
		} else if (!validateEmail(emailInput.value.trim())) {
			emailInput.classList.add("error");
			errorText[1].classList.add("error");
			msg(1).textContent = "Enter a valid email, like you@example.com";
			emailTick.classList.remove("success");
			isValid = false;
		} else {
			errorText[1].classList.remove("error");
			msg(1).textContent = "";
			emailInput.classList.remove("error");
			emailTick.classList.add("success");
		}

		if (
			passwordSubmission.value === "" ||
			passwordSubmission.value.length < 8
		) {
			passwordSubmission.classList.add("error");
			pwHint.classList.add("error");
			passwordTick.classList.remove("success");
			isValid = false;
		} else if (!validatePassword(passwordSubmission.value.trim())) {
			passwordSubmission.classList.add("error");
			pwHint.classList.add("error");
			passwordTick.classList.remove("success");
			isValid = false;
		} else {
			passwordSubmission.classList.remove("error");
			pwHint.classList.remove("error");
			passwordTick.classList.add("success");
		}

		if (
			passwordConfirmation.value === "" ||
			passwordConfirmation.value !== passwordSubmission.value
		) {
			passwordConfirmation.classList.add("error");
			passwordConfirmation.setAttribute("aria-invalid", "true");
			errorText[2].classList.add("error");
			msg(2).textContent = "Passwords don't match";
			confirmTick.classList.remove("success");
			isValid = false;
		} else {
			passwordConfirmation.classList.remove("error");
			passwordConfirmation.setAttribute("aria-invalid", "false");
			errorText[2].classList.remove("error");
			msg(2).textContent = "";
			confirmTick.classList.add("success");
		}

		if (!checkBox.checked) {
			checkBox.classList.add("error");
			errorText[3].classList.add("error");
			isValid = false;
		} else {
			checkBox.classList.remove("error");
			errorText[3].classList.remove("error");
		}

		submitAttempted = true;
		updateStatus();

		if (isValid) {
			if (successCallsign)
				successCallsign.textContent = inputGamer.value.trim();
			signUpSection.classList.add("is-complete");
			if (successTitle) successTitle.focus();
		}
	});
});
