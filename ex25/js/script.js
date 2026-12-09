const menu = document.getElementById("menu-chinh");

// Chuyển tới mục được chọn sau khi Bootstrap đóng menu trên điện thoại.
menu.addEventListener("click", function (event) {
    const link = event.target.closest("a.nav-link");

    if (!link) {
        return;
    }

    function navigateToSection() {
        if (window.location.hash === link.hash) {
            document.getElementById(link.hash.slice(1))?.scrollIntoView();
        } else {
            window.location.hash = link.hash;
        }
    }

    if (menu.open) {
        menu.addEventListener("hidden.bs.drawer", navigateToSection, { once: true });
    } else {
        navigateToSection();
    }
});
