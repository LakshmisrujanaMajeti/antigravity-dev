// Typewriter Effect
const texts = ["Java Developer", "Python Developer", "Web Developer"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";

(function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    document.getElementById("typewriter").textContent = letter;

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        setTimeout(type, 2000); // Wait before starting next word
    } else {
        setTimeout(type, 100);
    }
})();

// Scroll Animation
const observerOptions = {
    threshold: 0.2
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        }
    });
}, observerOptions);

const hiddenElements = document.querySelectorAll('.section, .hero, .skill-card, .project-card');
hiddenElements.forEach((el) => observer.observe(el));


// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // Animate Links
    navLinks.querySelectorAll('li').forEach((link, index) => {
        if (link.style.animation) {
            link.style.animation = '';
        } else {
            link.style.animation = `navLinkFade 0.5s ease forwards ${index / 7 + 0.3}s`;
        }
    });
    
    // Hamburger Animation
    hamburger.classList.toggle('toggle');
});

// Add this CSS for the animations injected via JS
const style = document.createElement('style');
style.innerHTML = `
    .nav-links.active {
        display: flex;
        flex-direction: column;
        position: absolute;
        right: 0px;
        top: 80px;
        height: 100vh;
        background-color: var(--bg-color);
        width: 100%;
        align-items: center;
        width: 50%;
        border-left: 1px solid var(--glass-border);
        transform: translateX(0%);
    }

    /* Animation Classes */
    .section, .hero, .skill-card, .project-card {
        opacity: 0;
        transform: translateY(20px);
        transition: all 0.6s ease-out;
    }

    .show {
        opacity: 1;
        transform: translateY(0);
    }

    @keyframes navLinkFade {
        from { opacity: 0; transform: translateX(50px); }
        to { opacity: 1; transform: translateX(0); }
    }
`;
document.head.appendChild(style);
