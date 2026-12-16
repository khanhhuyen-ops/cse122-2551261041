const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const form = document.getElementById("register-form");
const fullnameInput = document.getElementById("fullname");
const emailInput = document.getElementById("email");
const passwordInput = document.getElementById("password");
const confirmPasswordInput = document.getElementById("confirm-password");
const formSuccess = document.getElementById("form-success");

const feedbackElements = {
    fullname: document.getElementById("fullname-feedback"),
    email: document.getElementById("email-feedback"),
    password: document.getElementById("password-feedback"),
    confirmPassword: document.getElementById("confirm-password-feedback"),
};

/**
 * Cập nhật trạng thái hợp lệ / không hợp lệ cho một trường nhập liệu.
 */
function applyFieldState(input, feedbackEl, result) {
    if (!input || !feedbackEl) {
        return result.valid;
    }

    input.classList.toggle("is-valid", result.valid);
    input.classList.toggle("is-invalid", !result.valid);
    input.setAttribute("aria-invalid", String(!result.valid));

    feedbackEl.classList.toggle("is-valid", result.valid);
    feedbackEl.classList.toggle("is-invalid", !result.valid);
    feedbackEl.textContent = result.valid ? "✓ Hợp lệ" : `✗ ${result.message}`;

    return result.valid;
}

function validateFullname() {
    const value = fullnameInput.value.trim();

    if (!value) {
        return applyFieldState(fullnameInput, feedbackElements.fullname, {
            valid: false,
            message: "Họ và tên không được để trống",
        });
    }

    if (value.length < 2) {
        return applyFieldState(fullnameInput, feedbackElements.fullname, {
            valid: false,
            message: "Họ và tên phải có ít nhất 2 ký tự",
        });
    }

    return applyFieldState(fullnameInput, feedbackElements.fullname, { valid: true });
}

function validateEmail() {
    const value = emailInput.value.trim();

    if (!value) {
        return applyFieldState(emailInput, feedbackElements.email, {
            valid: false,
            message: "Email không được để trống",
        });
    }

    if (!value.includes("@")) {
        return applyFieldState(emailInput, feedbackElements.email, {
            valid: false,
            message: "Email không hợp lệ (thiếu ký tự @)",
        });
    }

    const [, domainPart = ""] = value.split("@");
    if (!domainPart || !domainPart.includes(".")) {
        return applyFieldState(emailInput, feedbackElements.email, {
            valid: false,
            message: "Email không hợp lệ (thiếu tên miền)",
        });
    }

    if (!EMAIL_REGEX.test(value)) {
        return applyFieldState(emailInput, feedbackElements.email, {
            valid: false,
            message: "Email không đúng định dạng (ví dụ: an.nv@tlu.edu.vn)",
        });
    }

    return applyFieldState(emailInput, feedbackElements.email, { valid: true });
}

function validatePassword() {
    const value = passwordInput.value;

    if (!value) {
        return applyFieldState(passwordInput, feedbackElements.password, {
            valid: false,
            message: "Mật khẩu không được để trống",
        });
    }

    if (value.length < 6) {
        return applyFieldState(passwordInput, feedbackElements.password, {
            valid: false,
            message: "Mật khẩu phải có ít nhất 6 ký tự",
        });
    }

    return applyFieldState(passwordInput, feedbackElements.password, { valid: true });
}

function validateConfirmPassword() {
    const value = confirmPasswordInput.value;
    const passwordValue = passwordInput.value;

    if (!value) {
        return applyFieldState(confirmPasswordInput, feedbackElements.confirmPassword, {
            valid: false,
            message: "Vui lòng xác nhận lại mật khẩu",
        });
    }

    if (value !== passwordValue) {
        return applyFieldState(confirmPasswordInput, feedbackElements.confirmPassword, {
            valid: false,
            message: "Mật khẩu xác nhận không khớp với mật khẩu ở trên",
        });
    }

    return applyFieldState(confirmPasswordInput, feedbackElements.confirmPassword, { valid: true });
}
