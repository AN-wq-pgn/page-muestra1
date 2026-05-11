let slides = document.querySelectorAll(".slide");
let prev = document.querySelector(".prev");
let next = document.querySelector(".next");
let dotsContainer = document.querySelector(".dots");

let index = 0;
let interval;

// Crear dots
slides.forEach((_, i) => {
    let dot = document.createElement("span");
    dot.addEventListener("click", () => {
        showSlide(i);
        resetAuto();
    });
    dotsContainer.appendChild(dot);
});

let dots = document.querySelectorAll(".dots span");

function showSlide(i) {
    slides.forEach(s => s.classList.remove("active"));
    dots.forEach(d => d.classList.remove("active"));

    slides[i].classList.add("active");
    dots[i].classList.add("active");

    index = i;
}

// Flechas
next.addEventListener("click", () => {
    index = (index + 1) % slides.length;
    showSlide(index);
    resetAuto();
});

prev.addEventListener("click", () => {
    index = (index - 1 + slides.length) % slides.length;
    showSlide(index);
    resetAuto();
});

// Auto
function autoSlide() {
    index = (index + 1) % slides.length;
    showSlide(index);
}

function startAuto() {
    interval = setInterval(autoSlide, 4000);
}

function resetAuto() {
    clearInterval(interval);
    startAuto();
}

// Init
showSlide(0);
startAuto();