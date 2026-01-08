/* =========================
   GLOBAL VARIABLES
========================= */
const searchInput = document.querySelector(".nav-search input");
const products = document.querySelectorAll(".product");
const addToCartBtns = document.querySelectorAll(".product .btn");
const navbar = document.querySelector("header");
const contactForm = document.querySelector("form");

let cartCount = 0;

/* =========================
   1. LIVE SEARCH FILTER
========================= */
searchInput.addEventListener("keyup", function () {
    const value = this.value.toLowerCase();

    products.forEach(product => {
        const title = product.querySelector("h3").innerText.toLowerCase();
        product.style.display = title.includes(value) ? "block" : "none";
    });
});

/* =========================
   2. ADD TO CART (FAKE)
========================= */
addToCartBtns.forEach(btn => {
    btn.addEventListener("click", () => {
        cartCount++;
        alert(`Item added to cart 🛒\nTotal items: ${cartCount}`);
    });
});

/* =========================
   3. STICKY NAVBAR SHADOW
========================= */
window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
        navbar.style.boxShadow = "0 4px 12px rgba(0,0,0,0.1)";
    } else {
        navbar.style.boxShadow = "none";
    }
});

/* =========================
   4. SMOOTH SCROLL NAV
========================= */
document.querySelectorAll("a[href^='#']").forEach(anchor => {
    anchor.addEventListener("click", function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute("href"))
            .scrollIntoView({ behavior: "smooth" });
    });
});

/* =========================
   5. CONTACT FORM UX
========================= */
contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    alert("Thank you for contacting TRiDS ✨\nWe will reach out soon.");
    this.reset();
});
