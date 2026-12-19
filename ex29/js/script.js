const pagination = document.getElementById("student-pagination");

if (pagination) {
    const TOTAL_PAGES = 3;
    let currentPage = 1;

    const prevItem = pagination.querySelector('[data-page="prev"]');
    const nextItem = pagination.querySelector('[data-page="next"]');
    const pageItems = Array.from(pagination.querySelectorAll('[data-page="1"], [data-page="2"], [data-page="3"]'));

    function setDisabledState(item, disabled) {
        if (!item) {
            return;
        }
        item.classList.toggle("disabled", disabled);
        const link = item.querySelector("a.page-link");
        if (link) {
            if (disabled) {
                link.setAttribute("tabindex", "-1");
                link.setAttribute("aria-disabled", "true");
            } else {
                link.removeAttribute("tabindex");
                link.removeAttribute("aria-disabled");
            }
        }
    }

    function renderPagination(page) {
        currentPage = Math.max(1, Math.min(TOTAL_PAGES, page));

        for (const item of pageItems) {
            const itemPage = Number(item.dataset.page);
            const isActive = itemPage === currentPage;
            item.classList.toggle("active", isActive);

            const link = item.querySelector("a.page-link");
            if (link) {
                if (isActive) {
                    link.setAttribute("aria-current", "page");
                } else {
                    link.removeAttribute("aria-current");
                }
            }
        }

        setDisabledState(prevItem, currentPage === 1);
        setDisabledState(nextItem, currentPage === TOTAL_PAGES);
    }

    pagination.addEventListener("click", (event) => {
        const link = event.target.closest("a.page-link");
        if (!link) {
            return;
        }

        event.preventDefault();
        const item = link.closest("li.page-item");
        if (!item || item.classList.contains("disabled")) {
            return;
        }

        const target = item.dataset.page;
        if (target === "prev") {
            renderPagination(currentPage - 1);
        } else if (target === "next") {
            renderPagination(currentPage + 1);
        } else {
            renderPagination(Number(target));
        }
    });
}
