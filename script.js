const slider = document.getElementById("slider");
const sliderValue = document.getElementById("sliderValue");
const email1 = document.getElementById("email1");
const email2 = document.getElementById("email2");
const warning = document.getElementById("warning");

slider.addEventListener("input", () => {
    sliderValue.textContent = slider.value;
});

function checkEmails() {
    if (email1.value && email2.value && email1.value !== email2.value) {
        warning.classList.remove("hidden");
    } else {
        warning.classList.add("hidden");
    }
}

email1.addEventListener("input", checkEmails);
email2.addEventListener("input", checkEmails);

document.getElementById("form").addEventListener("submit", (e) => {
    if (email1.value !== email2.value) {
        e.preventDefault();
        alert("Emaily se musí shodovat!");
    } else {
        alert("Výsledky budou zaslány na váš email.");
    }
});