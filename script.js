// ======================================
// NAVBAR SCROLL EFFECT
// ======================================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 80) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

// ======================================
// MOBILE MENU
// ======================================

const menuBtn = document.querySelector(".menu-btn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

    if (navLinks.classList.contains("active")) {

        menuBtn.innerHTML = '<i class="fa-solid fa-xmark"></i>';

    } else {

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    }

});

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

        menuBtn.innerHTML = '<i class="fa-solid fa-bars"></i>';

    });

});

// ======================================
// SMOOTH ACTIVE NAV LINKS
// ======================================

const sections = document.querySelectorAll("section");
const navItems = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});

// ======================================
// SCROLL REVEAL
// ======================================

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {

    threshold: 0.2

});

document.querySelectorAll(

".card,.experience-card,.hotel-card,.gallery img,.testimonial,.stat-box"

).forEach(el => {

    el.classList.add("hidden");

    observer.observe(el);

});

// ======================================
// STATISTICS COUNTER
// ======================================

const counters = document.querySelectorAll(".stat-box h2");

const countObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (!entry.isIntersecting) return;

        const counter = entry.target;

        const text = counter.innerText;

        const number = parseInt(text.replace(/\D/g, ""));

        const suffix = text.replace(/[0-9]/g, "");

        let count = 0;

        const speed = number / 80;

        const update = () => {

            count += speed;

            if (count < number) {

                counter.innerText = Math.floor(count) + suffix;

                requestAnimationFrame(update);

            } else {

                counter.innerText = number + suffix;

            }

        };

        update();

        countObserver.unobserve(counter);

    });

});

counters.forEach(counter => {

    countObserver.observe(counter);

});

// ======================================
// HERO PARALLAX
// ======================================

const hero = document.querySelector(".hero");
const siteContent = document.querySelector(".site-content");
const mouseGlow = document.querySelector(".mouse-glow");
const scrollBar = document.querySelector(".scroll-progress-bar");

window.addEventListener("scroll", () => {

    let offset = window.pageYOffset;

    hero.style.backgroundPositionY = offset * 0.5 + "px";

    const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;

    scrollBar.style.width = scrollPercent + "%";

});

window.addEventListener("mousemove", (e) => {

    mouseGlow.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;

});

// ======================================
// SEARCH BOX
// ======================================

const searchInput = document.querySelector(".search-box input");
const searchBtn = document.querySelector(".search-box button");

searchBtn.addEventListener("click", () => {

    if (searchInput.value.trim() === "") {

        alert("Please enter a destination.");

    } else {

        alert("Searching for: " + searchInput.value);

    }

});

searchInput.addEventListener("keypress", (e) => {

    if (e.key === "Enter") {

        searchBtn.click();

    }

});

// ======================================
// HERO TYPING EFFECT (DISABLED FOR STABILITY)
// ======================================

/*
const heroTitle = document.querySelector(".hero h1");

const text = heroTitle.innerText;

heroTitle.innerHTML = "";

let index = 0;

function typeText() {

    if (index < text.length) {

        heroTitle.innerHTML += text.charAt(index);

        index++;

        setTimeout(typeText, 40);

    }

}
*/

window.onload = () => {
    if (siteContent) {
        siteContent.style.opacity = "1";
    }
    AOS.init({
        duration: 1000,
        once: true,
        offset: 120
    });
    gsap.from(".hero-main-title", { y: 40, opacity: 0, duration: 1.2, ease: "power3.out" });
    gsap.from(".hero h1", { y: 100, opacity: 0, duration: 1.2 });
    gsap.from(".hero-text", { opacity: 0, delay: .5, y: 50, duration: 1 });
    gsap.from(".btn", { opacity: 0, scale: .8, delay: .9, stagger: .2 });
};

// ======================================
// GALLERY LIGHTBOX
// ======================================

const galleryImages = document.querySelectorAll(".gallery-grid img");

galleryImages.forEach(image => {

    image.addEventListener("click", () => {

        const overlay = document.createElement("div");

        overlay.style.position = "fixed";
        overlay.style.left = "0";
        overlay.style.top = "0";
        overlay.style.width = "100%";
        overlay.style.height = "100%";
        overlay.style.background = "rgba(0,0,0,.85)";
        overlay.style.display = "flex";
        overlay.style.alignItems = "center";
        overlay.style.justifyContent = "center";
        overlay.style.zIndex = "9999";

        const img = document.createElement("img");

        img.src = image.src;
        img.style.maxWidth = "90%";
        img.style.maxHeight = "90%";
        img.style.borderRadius = "20px";

        overlay.appendChild(img);

        document.body.appendChild(overlay);

        overlay.addEventListener("click", () => {

            overlay.remove();

        });

    });

});

// ======================================
// AUTO TESTIMONIAL SLIDER
// ======================================

const testimonials = document.querySelectorAll(".testimonial");

let testimonialIndex = 0;

function rotateTestimonials() {

    testimonials.forEach((card, index) => {

        card.style.display = "none";

        if (index === testimonialIndex) {

            card.style.display = "block";

        }

    });

    testimonialIndex++;

    if (testimonialIndex >= testimonials.length) {

        testimonialIndex = 0;

    }

}

if (window.innerWidth < 992 && testimonials.length > 0) {

    rotateTestimonials();

    setInterval(rotateTestimonials, 4000);

}

// ======================================
// BACK TO TOP BUTTON
// ======================================

const topBtn = document.createElement("button");

topBtn.innerHTML = '<i class="fa-solid fa-arrow-up"></i>';

topBtn.style.position = "fixed";
topBtn.style.right = "25px";
topBtn.style.bottom = "25px";
topBtn.style.width = "55px";
topBtn.style.height = "55px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#D5A36F";
topBtn.style.color = "white";
topBtn.style.cursor = "pointer";
topBtn.style.fontSize = "18px";
topBtn.style.display = "none";
topBtn.style.boxShadow = "0 10px 20px rgba(0,0,0,.2)";
topBtn.style.zIndex = "999";

document.body.appendChild(topBtn);

window.addEventListener("scroll", () => {

    if (window.scrollY > 500) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ======================================
// CURRENT YEAR (OPTIONAL)
// ======================================

const copyright = document.querySelector(".copyright");

if (copyright) {

    copyright.innerHTML =
        `© ${new Date().getFullYear()} Golden Summer Fields. All Rights Reserved.`;

}

console.log("Golden Summer Fields Tourism Website Loaded Successfully 🌿");

const loader = document.getElementById("loader");

window.addEventListener("load", () => {
    setTimeout(() => {
        if (loader) {
            loader.style.opacity = "0";
        }
        setTimeout(() => {
            if (loader) {
                loader.remove();
            }
        }, 800);
    }, 2500);
});