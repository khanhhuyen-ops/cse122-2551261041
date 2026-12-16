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
    greetingOutput.textContent = getGreetingByHour(now.getHours());
};

const syncFormInputs = (date) => {
    if (!dayInput || !monthInput || !yearInput) {
        return;
    }
    dayInput.value = String(date.getDate());
    monthInput.value = String(date.getMonth() + 1);
    yearInput.value = String(date.getFullYear());
};

const initCalendar = () => {
    const today = new Date();
    renderCalendar(today);
    renderGreeting(today);
    syncFormInputs(today);
};

initCalendar();
