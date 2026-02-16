const slider = document.getElementById("slider");
const sliderValue = document.getElementById("sliderValue");
const email1 = document.getElementById("email1");
const email2 = document.getElementById("email2");
const warning = document.getElementById("warning");
const submitBtn = document.getElementById("submitBtn");
const resetBtn = document.getElementById("resetBtn");
const form = document.getElementById("form");

/* ---------------- */
/* SLIDER */
/* ---------------- */

slider.addEventListener("input", () => {
    sliderValue.textContent = slider.value;
});

/* ---------------- */
/* EMAIL KONTROLA */
/* ---------------- */

function checkEmails() {
    if (email1.value !== email2.value) {
        warning.classList.remove("hidden");
    } else {
        warning.classList.add("hidden");
    }
}

email1.addEventListener("input", checkEmails);
email2.addEventListener("input", checkEmails);

/* ---------------- */
/* ODESLAT TLAČÍTKO */
/* ---------------- */

submitBtn.addEventListener("mouseenter", () => {
    submitBtn.style.transform = "scale(1.2) rotate(2deg)";
    submitBtn.style.backgroundColor = "rgb(111,22,33)";
    submitBtn.style.color = "rgb(200,111,23)";
});

submitBtn.addEventListener("mouseleave", () => {
    submitBtn.style.transform = "scale(1)";
});

/* ---------------- */
/* RESET TLAČÍTKO */
/* ---------------- */

resetBtn.addEventListener("click", () => {
    resetBtn.classList.add("clicked");

    setTimeout(() => {
        resetBtn.classList.remove("clicked");
    }, 1000);
});
