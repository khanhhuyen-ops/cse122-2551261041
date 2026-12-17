const previewImage = document.getElementById("preview-image");
const controlsBar = document.getElementById("controls-bar");
const effectStatus = document.getElementById("effect-status");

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
    if (!previewImage || !controlsBar) {
        return;
    }

    previewImage.classList.remove(...EFFECT_CLASSES);
    previewImage.classList.add(`effect-${effectName}`);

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
