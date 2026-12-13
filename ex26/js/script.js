const form = document.getElementById("registration-form");
const confirmation = document.getElementById("registration-success");

if (form && confirmation) {
    const fullName = form.elements.namedItem("fullName");
    const studentId = form.elements.namedItem("studentId");
    const email = form.elements.namedItem("email");
    const phone = form.elements.namedItem("phone");
    const className = form.elements.namedItem("className");

    form.addEventListener("submit", (event) => {
        event.preventDefault();

        fullName.value = fullName.value.trim();
        studentId.value = studentId.value.trim();
        email.value = email.value.trim();
        phone.value = phone.value.trim();

        form.classList.add("was-validated");

        if (!form.checkValidity()) {
            confirmation.hidden = true;
            form.querySelector(":invalid")?.focus();
            return;
        }

        confirmation.textContent = `Đăng ký thành công! ${fullName.value} (${studentId.value}) – lớp ${className.value}.`;
        confirmation.hidden = false;
        confirmation.focus();
    });

    form.addEventListener("input", () => {
        confirmation.hidden = true;
    });

    form.addEventListener("reset", () => {
        form.classList.remove("was-validated");
        confirmation.hidden = true;
        confirmation.textContent = "";
    });
}
