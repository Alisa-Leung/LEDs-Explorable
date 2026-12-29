const parts = document.querySelectorAll("#led-parts li");
const led = document.querySelector("#what-led");
const materialSelect = document.querySelector("#material-select");
const experimentLed = document.querySelector("#experiment-led");
const description = document.querySelector("#material-description");
const semiconductorDie = experimentLed.querySelector("#semiconductor-die rect");
const epoxyDome = experimentLed.querySelector("#epoxy-dome path");
const epoxyBase = experimentLed.querySelector("#epoxy-base path");
const ledColors = {
    violet: {
        color: "#B3A0C9",
        wavelength: "380-450nm",
        description: "Violet light!"
    },
    blue: {
        color: "#91B4CE",
        wavelength: "450-495nm",
        description: "Blue light!"
    },
    green: {
        color: "#A6BE9B",
        wavelength: "495-570nm",
        description: "Green light!"
    },
    yellow: {
        color: "#E3CB87",
        wavelength: "570-590nm",
        description: "Yellow light!"
    },
    orange: {
        color: "#DDAA83",
        wavelength: "590-620nm",
        description: "Orange light!"
    },
    red: {
        color: "#D99A96",
        wavelength: "620-750nm",
        description: "Red light!"
    },
}


parts.forEach(part => {
    const id = part.dataset.part;
    const component = led.querySelector(`#${id}`);
    if (!component) return;
    function activate() {
        component.classList.add("is-active");
        part.classList.add("is-active");
    }
    function deactivate() {
        component.classList.remove("is-active");
        part.classList.remove("is-active");
    }
    part.addEventListener("mouseenter", activate);
    part.addEventListener("mouseleave", deactivate);
    component.addEventListener("mouseenter", activate);
    component.addEventListener("mouseleave", deactivate);
});

materialSelect.addEventListener("change", updateLED);
updateLED();

function updateLED() {
    const selected = ledColors[materialSelect.value];
    if (!selected) return;
    semiconductorDie.style.fill = selected.color;
    epoxyDome.style.fill = selected.color;
    epoxyBase.style.fill = selected.color;
    description.textContent = `${selected.description} Wavelength: ${selected.wavelength}`;
}