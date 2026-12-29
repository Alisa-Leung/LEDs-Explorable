const parts = document.querySelectorAll("#led-parts li");
const led = document.querySelector("#what-led");
const materialSelect = document.querySelector("#material-select");
const experimentLed = document.querySelector("#experiment-led");
const description = document.querySelector("#material-description");
const semiconductorDie = experimentLed.querySelector("#semiconductor-die rect");
const epoxyDome = experimentLed.querySelector("#epoxy-dome path");
const epoxyBase = experimentLed.querySelector("#epoxy-base path");
const modal = document.querySelector("#part-modal");
const modalTitle = document.querySelector("#modal-title");
const modalDescription = document.querySelector("#modal-description");
const closeButton = document.querySelector("#modal-close");
const redSlider = document.querySelector("#red-slider");
const greenSlider = document.querySelector("#green-slider");
const blueSlider = document.querySelector("#blue-slider");
const ledDome = document.querySelector("#rgb-led-dome path");
const ledBase = document.querySelector("#rgb-led-base path");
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
const ledParts = {
    "epoxy-case": {
        title: "Epoxy Case/Lens",
        description: "The transparent outer casing protects the internal components and helps direct the light outward."
    },
    "bonding-wire": {
        title: "Bonding Wire",
        description: "The bonding wire connects the semiconductor die to the anode, allowing for electrical current to flow through."
    },
    "reflective-cavity": {
        title: "Reflective Cavity",
        description: "The reflective cavity helps direct light produced by the semiconductor outward through the LED lens."
    },
    "anvil": {
        title: "Anvil",
        description: "The anvil supports the semiconductor die and acts as part of the LED's electrical connection."
    },
    "post": {
        title: "Post",
        description: "The post provides an electrical connection to the LED's internal components."
    },
    "semiconductor-die": {
        title: "Semiconductor Die",
        description: "This is where the light is generated! Electrons release energy as photons when they transition to lower energy states."
    },
    "cathode": {
        title: "Cathode",
        description: "The cathode is the negative terminal of the LED."
    },
    "anode": {
        title: "Anode",
        description: "The anode is the positive terminal of the LED."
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

document.querySelector("#what-led").addEventListener("click", (event) => {
    const partElement = event.target.closest("[id]");
    if (partElement && ledParts[partElement.id]) {
        openModal(partElement.id);
    }
});

closeButton.addEventListener("click", () => {
    modal.hidden = true;
});

modal.addEventListener("click", (event) => {
    if (event.target === modal) {
        modal.hidden = true;
    }
});

document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
        modal.hidden = true;
    }
});

redSlider.addEventListener("input", updateRGB);
greenSlider.addEventListener("input", updateRGB);
blueSlider.addEventListener("input", updateRGB);

document.querySelectorAll("#rgb-presets button").forEach(button => {
    button.addEventListener("click", () => {
        const [red, green, blue] = button.dataset.color.split(",");
        redSlider.value = red;
        greenSlider.value = green;
        blueSlider.value = blue;
        updateRGB();
    });
});

updateRGB();

function updateLED() {
    const selected = ledColors[materialSelect.value];
    if (!selected) return;
    semiconductorDie.style.fill = selected.color;
    epoxyDome.style.fill = selected.color;
    epoxyBase.style.fill = selected.color;
    description.textContent = `${selected.description} Wavelength: ${selected.wavelength}`;
}

function openModal(part) {
    const info = ledParts[part];
    if (!info) return;
    modalTitle.textContent = info.title;
    modalDescription.textContent = info.description;
    modal.hidden = false;
}

function updateRGB() {
    const red = Number(redSlider.value);
    const green = Number(greenSlider.value);
    const blue = Number(blueSlider.value);
    const color = `rgb(${red}, ${green}, ${blue})`;
    ledDome.style.fill = color;
    ledBase.style.fill = color;
    ledDome.style.boxShadow = `0 0 35px rgba(${red}, ${green}, ${blue}, 0.6)`;
    document.querySelector("#red-value").textContent = red;
    document.querySelector("#green-value").textContent = green;
    document.querySelector("#blue-value").textContent = blue;
    document.querySelector("#rgb-value").textContent = `RGB(${red}, ${green}, ${blue})`;
    const hex = [red, green, blue].map(value => value.toString(16).padStart(2, "0")).join("").toUpperCase();
    document.querySelector("#hex-value").textContent = `#${hex}`;
}