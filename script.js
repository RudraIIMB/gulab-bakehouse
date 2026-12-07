// script.js - Gulab Bakehouse
// Runs on every page, so each part first checks that its element exists.

// 1. Mobile menu: the Menu button shows and hides the links
const menuButton = document.getElementById("menu-button");
const navLinks = document.getElementById("nav-links");

menuButton.addEventListener("click", function () {
    navLinks.classList.toggle("open");
});

// 2. Contact form: live character counter for the order box
const orderInput = document.getElementById("order-details");
const charCount = document.getElementById("char-count");

if (orderInput !== null) {
    orderInput.addEventListener("keydown", function () {
        // wait a tiny moment so the new letter is counted too
        setTimeout(function () {
            charCount.textContent = `${orderInput.value.length} / 100 characters`;
        }, 0);
    });
}

// 3. Home page: show one testimonial at a time, change every 5 seconds
const testimonials = document.querySelectorAll(".testimonial");
let currentIndex = 0;

if (testimonials.length > 0) {
    setInterval(function () {
        testimonials[currentIndex].classList.remove("active");
        // % brings the index back to 0 after the last testimonial
        currentIndex = (currentIndex + 1) % testimonials.length;
        testimonials[currentIndex].classList.add("active");
    }, 5000);
}
