"use strict";

const yearOutput = document.getElementById("calendar-year");
const monthOutput = document.getElementById("calendar-month");
const dayOutput = document.getElementById("calendar-day");
const weekdayOutput = document.getElementById("calendar-weekday");
const greetingOutput = document.getElementById("greeting-text");
const calendarForm = document.getElementById("calendar-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");
const formError = document.getElementById("form-error");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
});

const getGreetingByHour = (hour) => {
    if (hour < 12) {
        return "Chào buổi sáng!";
    }
    if (hour < 18) {
        return "Chào buổi chiều!";
    }
    return "Chào buổi tối!";
};

const formatVietnameseWeekday = (date) => {
    const raw = weekdayFormatter.format(date);
    return raw.charAt(0).toUpperCase() + raw.slice(1);
};

const renderCalendar = (date) => {
    if (!yearOutput || !monthOutput || !dayOutput || !weekdayOutput) {
        return;
    }
    yearOutput.textContent = String(date.getFullYear());
    monthOutput.textContent = `Tháng ${date.getMonth() + 1}`;
    dayOutput.textContent = String(date.getDate());
    weekdayOutput.textContent = formatVietnameseWeekday(date);
};

const renderGreeting = (now) => {
    if (!greetingOutput) {
        return;
    }
    const greeting = getGreetingByHour(now.getHours());
    if (greetingOutput.textContent !== greeting) {
        greetingOutput.textContent = greeting;
    }
};

const syncFormInputs = (date) => {
    if (!dayInput || !monthInput || !yearInput) {
        return;
    }
    dayInput.value = String(date.getDate());
    monthInput.value = String(date.getMonth() + 1);
    yearInput.value = String(date.getFullYear());
};

const showError = (message) => {
    if (!formError) {
        return;
    }
    formError.textContent = message;
    formError.hidden = false;
};

const clearError = () => {
    if (!formError) {
        return;
    }
    formError.textContent = "";
    formError.hidden = true;
};

const parseStrictInteger = (rawValue) => {
    const trimmed = String(rawValue).trim();
    if (!/^\d+$/.test(trimmed)) {
        return null;
    }
    return Number.parseInt(trimmed, 10);
};

const createValidatedDate = (day, month, year) => {
    if (year < 1 || year > 9999 || month < 1 || month > 12 || day < 1 || day > 31) {
        return null;
    }
    const candidate = new Date(year, month - 1, day);
    candidate.setFullYear(year, month - 1, day);
    if (
        candidate.getFullYear() !== year ||
        candidate.getMonth() !== month - 1 ||
        candidate.getDate() !== day
    ) {
        return null;
    }
    return candidate;
};

const handleFormSubmit = (event) => {
    event.preventDefault();
    if (!dayInput || !monthInput || !yearInput) {
        return;
    }

    const day = parseStrictInteger(dayInput.value);
    const month = parseStrictInteger(monthInput.value);
    const year = parseStrictInteger(yearInput.value);

    if (day === null || month === null || year === null) {
        showError("Vui lòng nhập đầy đủ Ngày, Tháng, Năm bằng số nguyên hợp lệ.");
        return;
    }

    const validDate = createValidatedDate(day, month, year);
    if (!validDate) {
        showError(`Ngày ${day}/${month}/${year} không tồn tại trên lịch. Vui lòng kiểm tra lại.`);
        return;
    }

    clearError();
    renderCalendar(validDate);
    renderGreeting(new Date());
};

const initCalendar = () => {
    const today = new Date();
    renderCalendar(today);
    renderGreeting(today);
    syncFormInputs(today);
    setInterval(() => renderGreeting(new Date()), 60_000);

    if (calendarForm) {
        calendarForm.addEventListener("submit", handleFormSubmit);
        calendarForm.addEventListener("input", clearError);
    }
};

initCalendar();
