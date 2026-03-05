// carousel.js
// full-screen background image carousel with fade transition
// vanilla JavaScript, no external libs

// configuration
const slideInterval = 4000; // 4 seconds

// grab slides container
const slides = document.querySelectorAll('#bgCarousel .slide');
let currentSlide = 0;

function showSlide(index) {
    slides.forEach((s, i) => {
        s.classList.toggle('active', i === index);
    });
}

function nextSlide() {
    currentSlide = (currentSlide + 1) % slides.length;
    showSlide(currentSlide);
}

// start automatic cycling when DOM loaded
window.addEventListener('DOMContentLoaded', () => {
    if (slides.length === 0) return;
    showSlide(currentSlide);
    setInterval(nextSlide, slideInterval);
});