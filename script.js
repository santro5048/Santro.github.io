// Welcome Message
console.log("Welcome to Santhosh's Portfolio!");


// Active Navigation on Scroll
const allNavLinks = document.querySelectorAll(".navbar ul li a");
const pageSections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    pageSections.forEach(section => {

        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;

        if (window.scrollY >= sectionTop - 200) {
            currentSection = section.getAttribute("id");
        }

    });

    allNavLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);
window.addEventListener("load", updateActiveNavigation);


// Mobile Menu
const menuToggle = document.getElementById("menu-toggle");
const mobileNavLinks = document.getElementById("nav-links");

if (menuToggle && mobileNavLinks) {

    menuToggle.addEventListener("click", () => {
        mobileNavLinks.classList.toggle("open");
    });

    mobileNavLinks.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", () => {
            mobileNavLinks.classList.remove("open");
        });

    });

}


// Upward and Downward Scroll Animation
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");
            entry.target.classList.remove("hide");

        } else {

            entry.target.classList.remove("show");
            entry.target.classList.add("hide");

        }

    });

}, {
    threshold: 0.15
});

sections.forEach(section => {
    observer.observe(section);
});


// Typing Animation
const typingText = document.querySelector(".typing-text");

const words = [
    "Software Developer"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {

    if (!typingText) return;

    const currentWord = words[wordIndex];

    typingText.textContent = currentWord.substring(0, charIndex);

    if (!deleting) {

        charIndex++;

        if (charIndex > currentWord.length) {

            deleting = true;

            setTimeout(typeEffect, 1500);
            return;

        }

    } else {

        charIndex--;

        if (charIndex < 0) {

            deleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            charIndex = 0;

        }

    }

    setTimeout(typeEffect, deleting ? 50 : 100);
}

typeEffect();
// =========================================
// SCROLL PROGRESS BAR
// =========================================

const scrollProgress = document.getElementById("scroll-progress");

function updateScrollProgress() {

    if (!scrollProgress) return;

    const scrollTop = window.scrollY;

    const scrollHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress = scrollHeight > 0
        ? (scrollTop / scrollHeight) * 100
        : 0;

    scrollProgress.style.width = progress + "%";
}

window.addEventListener("scroll", updateScrollProgress);
window.addEventListener("load", updateScrollProgress);