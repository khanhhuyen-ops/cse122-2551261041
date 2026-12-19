const form = document.getElementById("registration-form");
const confirmation = document.getElementById("registration-success");

if (form && confirmation) {
    const fullName = form.elements.namedItem("fullName");
    const studentId = form.elements.namedItem("studentId");
    const className = form.elements.namedItem("className");
    const requiredControls = Array.from(form.querySelectorAll("[required]"));

    /**
     * Kiểm tra một trường bắt buộc và cập nhật lớp .is-valid / .is-invalid.
     */
    function validateControl(control) {
        if (control.matches('input[type="text"], textarea')) {
            control.setCustomValidity(control.value.trim() ? "" : "Vui lòng điền thông tin.");
        }

        const isValid = control.validity.valid;
        control.classList.toggle("is-valid", isValid);
        control.classList.toggle("is-invalid", !isValid);
        control.setAttribute("aria-invalid", String(!isValid));
        return isValid;
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        let firstInvalid = null;
        for (const control of requiredControls) {
            const valid = validateControl(control);
            if (!valid && !firstInvalid) {
                firstInvalid = control;
            }
        }

        form.classList.add("was-validated");

        if (firstInvalid) {
            confirmation.hidden = true;
            firstInvalid.focus();
            return;
        }

        const selectedSkill = form.querySelector('input[name="favoriteSkill"]:checked')?.value || "HTML5/CSS3";
        confirmation.textContent = `Đăng ký thành công! ${fullName.value.trim()} (${studentId.value.trim()}) – lớp ${className.value}, kỹ năng yêu thích: ${selectedSkill}.`;
        confirmation.hidden = false;
        confirmation.focus();
    });

    for (const control of requiredControls) {
        const eventName = control.type === "checkbox" || control.tagName === "SELECT" ? "change" : "input";
        control.addEventListener(eventName, () => {
            confirmation.hidden = true;
            if (form.classList.contains("was-validated") || control.classList.contains("is-invalid")) {
                validateControl(control);
            }
        });
    }

    form.addEventListener("change", (event) => {
        if (event.target.name === "favoriteSkill") {
            confirmation.hidden = true;
        }
    });

    form.addEventListener("reset", () => {
        form.classList.remove("was-validated");
        for (const control of requiredControls) {
            control.classList.remove("is-valid", "is-invalid");
            control.removeAttribute("aria-invalid");
            control.setCustomValidity("");
        }
        confirmation.hidden = true;
        confirmation.textContent = "";
    });
}
