const parts = document.querySelectorAll("#led-parts li");
const led = document.querySelector("#what-led");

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
})