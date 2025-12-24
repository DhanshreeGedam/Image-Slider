const slides = document.querySelectorAll(".slide");
const dotsContainer = document.querySelector(".dots");
let currentIndex = 0;

// Generate dots based on slide count
slides.forEach((slide, index) => {
    const dot = document.createElement("div");
    dot.classList.add("dot");
    dotsContainer.appendChild(dot);

    dot.addEventListener("click", () => {
        currentIndex = index;
        showSlide();
    });
});

const dots = document.querySelectorAll(".dot");

// Show slide function
function showSlide() {
    slides.forEach((slide, i) => {
        slide.classList.toggle("active", i === currentIndex);
    });

    dots.forEach((dot, i) => {
        dot.classList.toggle("active", i === currentIndex);
    });
}

// Buttons
document.querySelector(".next").addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide();
});

document.querySelector(".prev").addEventListener("click", () => {
    currentIndex = (currentIndex - 1 + slides.length) % slides.length;
    showSlide();
});

// Auto slide
setInterval(() => {
    currentIndex = (currentIndex + 1) % slides.length;
    showSlide();
}, 4000);

// Initial load
showSlide();
