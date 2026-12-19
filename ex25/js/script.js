const menu = document.getElementById("menu-chinh");

if (menu) {
    // Tự động thu gọn navbar collapse trên màn hình nhỏ khi chọn mục điều hướng.
    menu.addEventListener("click", function (event) {
        const link = event.target.closest("a.nav-link");

        if (!link) {
            return;
        }

        if (menu.classList.contains("show") && typeof bootstrap !== "undefined") {
            const collapseInstance = bootstrap.Collapse.getOrCreateInstance(menu, { toggle: false });
            collapseInstance.hide();
        }
    });
}
