const STORAGE_KEY = "ex22-theme-mode";
const themeSwitch = document.getElementById("theme-switch");
const themeStatus = document.getElementById("theme-status");

function readSavedTheme() {
    try {
        return localStorage.getItem(STORAGE_KEY);
    } catch {
        return null;
    }
}

function saveTheme(mode) {
    try {
        localStorage.setItem(STORAGE_KEY, mode);
    } catch {
        // Bỏ qua nếu trình duyệt chặn localStorage ở chế độ tệp cục bộ.
    }
}

/**
 * Áp dụng chế độ Sáng/Tối lên <body> và đồng bộ trạng thái nút gạt + thông báo.
 */
function applyTheme(isDark) {
    document.body.classList.toggle("toi", isDark);

    if (themeSwitch) {
        themeSwitch.setAttribute("aria-checked", String(isDark));
    }

    if (themeStatus) {
        themeStatus.textContent = isDark
            ? "Đây là giao diện ở chế độ TỐI (đang bật)."
            : "Đây là giao diện ở chế độ SÁNG (đang tắt).";
    }
}

// Khởi tạo theo trạng thái đã lưu (mặc định là chế độ TỐI theo giao diện mục tiêu).
const savedTheme = readSavedTheme();
const initialDark = savedTheme === "dark" ||
    (savedTheme !== "light" && document.body.classList.contains("toi"));
applyTheme(initialDark);

if (themeSwitch) {
    themeSwitch.addEventListener("click", () => {
        const nextDark = !document.body.classList.contains("toi");
        applyTheme(nextDark);
        saveTheme(nextDark ? "dark" : "light");
    });
}
