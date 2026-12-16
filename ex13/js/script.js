const digitElements = {
    hourTens: document.getElementById("hour-tens"),
    hourOnes: document.getElementById("hour-ones"),
    minuteTens: document.getElementById("minute-tens"),
    minuteOnes: document.getElementById("minute-ones"),
    secondTens: document.getElementById("second-tens"),
    secondOnes: document.getElementById("second-ones"),
};

const clockTimeElement = document.getElementById("clock-time");
const greetingTextElement = document.getElementById("greeting-text");

/**
 * Tách một số có tối đa 2 chữ số thành hàng chục và hàng đơn vị.
 */
function splitTwoDigits(value) {
    return {
        tens: Math.floor(value / 10),
        ones: value % 10,
    };
}

/**
 * Trả về đường dẫn ảnh GIF tương ứng với một chữ số (0 -> 9).
 */
function getDigitImagePath(digit) {
    return `images/0${digit}.gif`;
}

/**
 * Cập nhật một phần tử ảnh chữ số nếu giá trị thay đổi.
 */
function setDigitImage(element, digit) {
    if (!element) {
        return;
    }

    const nextSrc = getDigitImagePath(digit);
    const nextAlt = String(digit);

    if (element.getAttribute("src") !== nextSrc) {
        element.setAttribute("src", nextSrc);
        element.setAttribute("alt", nextAlt);
    }
}

/**
 * Hiển thị giờ, phút, giây lên 6 ảnh LED và cập nhật thuộc tính thẻ <time>.
 */
function renderClockDigits(hours, minutes, seconds) {
    const h = splitTwoDigits(hours);
    const m = splitTwoDigits(minutes);
    const s = splitTwoDigits(seconds);

    setDigitImage(digitElements.hourTens, h.tens);
    setDigitImage(digitElements.hourOnes, h.ones);
    setDigitImage(digitElements.minuteTens, m.tens);
    setDigitImage(digitElements.minuteOnes, m.ones);
    setDigitImage(digitElements.secondTens, s.tens);
    setDigitImage(digitElements.secondOnes, s.ones);

    if (clockTimeElement) {
        const formatted = `${h.tens}${h.ones}:${m.tens}${m.ones}:${s.tens}${s.ones}`;
        clockTimeElement.setAttribute("datetime", formatted);
        clockTimeElement.setAttribute("aria-label", formatted);
    }
}

/**
 * Xác định lời chào theo khung giờ hiện tại của hệ thống.
 */
function getGreetingByHour(hour) {
    if (hour < 12) {
        return "Chào buổi sáng";
    }
    if (hour < 18) {
        return "Chào buổi chiều";
    }
    return "Chào buổi tối";
}

/**
 * Cập nhật đồng hồ thời gian thực và lời chào mỗi giây.
 */
function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();

    renderClockDigits(hours, minutes, seconds);

    if (greetingTextElement) {
        const nextGreeting = getGreetingByHour(hours);
        if (greetingTextElement.textContent !== nextGreeting) {
            greetingTextElement.textContent = nextGreeting;
        }
    }
}

updateClock();
const clockTimerId = setInterval(updateClock, 1000);

window.addEventListener("beforeunload", () => {
    clearInterval(clockTimerId);
});
