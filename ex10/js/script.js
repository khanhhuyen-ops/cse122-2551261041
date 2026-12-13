const form = document.getElementById("contact-form");
const statusMessage = document.getElementById("form-status");

if (form && statusMessage) {
    form.addEventListener("submit", (event) => {
        event.preventDefault();

        const fullnameInput = form.elements.namedItem("fullname");
        const emailInput = form.elements.namedItem("email");
        const messageInput = form.elements.namedItem("message");

        fullnameInput.value = fullnameInput.value.trim();
        emailInput.value = emailInput.value.trim();
        messageInput.value = messageInput.value.trim();

        if (!form.reportValidity()) {
            statusMessage.hidden = true;
            return;
        }

        statusMessage.textContent = `Cảm ơn ${fullnameInput.value}! Yêu cầu liên hệ của bạn đã được ghi nhận, chúng tôi sẽ phản hồi qua ${emailInput.value} trong 24 giờ.`;
        statusMessage.hidden = false;
    });

    form.addEventListener("input", () => {
        statusMessage.hidden = true;
    });

    form.addEventListener("reset", () => {
        statusMessage.hidden = true;
        statusMessage.textContent = "";
    });
}
