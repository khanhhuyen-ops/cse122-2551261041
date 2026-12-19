const previewImage = document.getElementById("preview-image");
const controlsBar = document.getElementById("controls-bar");
const effectStatus = document.getElementById("effect-status");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let revealAnimation;

const EFFECT_CLASSES = [
    "effect-gray",
    "effect-xray",
    "effect-invert",
    "effect-fliph",
    "effect-flipv",
    "effect-glow",
    "effect-shadow",
    "effect-bold-shadow",
    "effect-drop-shadow",
    "effect-blur",
    "effect-wave",
    "effect-mask",
    "effect-alpha",
];

/**
 * Áp dụng lớp hiệu ứng tương ứng lên ảnh và đánh dấu nút đang chọn.
 */
function applyEffect(effectName, activeButton) {
    const effectClass = `effect-${effectName}`;
    if (!previewImage || !EFFECT_CLASSES.includes(effectClass) || previewImage.classList.contains(effectClass)) {
        return;
    }

    const needsFade = [effectClass, ...previewImage.classList].some((name) =>
        name === "effect-wave" || name === "effect-mask"
    );
    previewImage.classList.remove(...EFFECT_CLASSES);
    previewImage.classList.add(effectClass);

    revealAnimation?.cancel();
    if (needsFade && !reducedMotion.matches) {
        const opacity = Number(getComputedStyle(previewImage).getPropertyValue("--effect-opacity").trim() || 1);
        revealAnimation = previewImage.animate({ opacity: [opacity * 0.6, opacity] }, { duration: 220, easing: "ease-out" });
    }

    const buttons = controlsBar.querySelectorAll("button.effect-btn");
    for (const btn of buttons) {
        const isSelected = btn === activeButton;
        btn.classList.toggle("is-active", isSelected);
        btn.setAttribute("aria-pressed", String(isSelected));
    }

    if (effectStatus && activeButton) {
        effectStatus.textContent = `Hiệu ứng đang áp dụng: ${activeButton.textContent}`;
    }
}

if (controlsBar) {
    controlsBar.addEventListener("click", (event) => {
        const button = event.target.closest("button.effect-btn");
        if (!button) {
            return;
        }

        const effectName = button.dataset.effect;
        if (effectName) {
            applyEffect(effectName, button);
        }
    });
}
