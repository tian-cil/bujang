/* =====================================
   SCROLL REVEAL (INTERSECTION OBSERVER)
   ===================================== */
const elements = document.querySelectorAll(
    ".section, .card, .hero-text"
);

const observer = new IntersectionObserver(
    entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }
        });
    },
    { threshold: 0.15 }
);

elements.forEach(el => {
    el.classList.add("reveal");
    observer.observe(el);
});

/* =====================================
   DARK / LIGHT MODE TOGGLE
   ===================================== */
const toggle = document.createElement("button");
toggle.innerText = "☀ / 🌙";
toggle.setAttribute("aria-label", "Toggle theme");

Object.assign(toggle.style, {
    position: "fixed",
    bottom: "24px",
    right: "24px",
    padding: "12px 18px",
    borderRadius: "999px",
    border: "none",
    cursor: "pointer",
    background: "#38bdf8",
    color: "#020617",
    fontSize: "0.9rem",
    zIndex: "1000",
});

document.body.appendChild(toggle);

toggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
});

document.querySelectorAll('.contact-icons a').forEach(icon => {
    icon.addEventListener('click', function (e) {
        const ripple = document.createElement('span');
        const rect = this.getBoundingClientRect();

        ripple.style.left = `${e.clientX - rect.left}px`;
        ripple.style.top = `${e.clientY - rect.top}px`;
        ripple.style.position = 'absolute';
        ripple.style.width = '120px';
        ripple.style.height = '120px';
        ripple.style.background = 'rgba(255,255,255,0.35)';
        ripple.style.borderRadius = '50%';
        ripple.style.transform = 'translate(-50%, -50%)';
        ripple.style.animation = 'ripple 0.6s ease-out';

        this.appendChild(ripple);

        setTimeout(() => ripple.remove(), 600);
    });
});

/* Ripple animation */
const style = document.createElement('style');
style.innerHTML = `
@keyframes ripple {
    from { opacity: 0.6; transform: translate(-50%, -50%) scale(0); }
    to   { opacity: 0; transform: translate(-50%, -50%) scale(1); }
}`;
document.head.appendChild(style);

document.querySelectorAll('.hero-icons span').forEach(icon => {
    icon.addEventListener('mouseenter', () => {
        icon.style.boxShadow = '0 0 20px rgba(167,139,250,0.6)';
    });

    icon.addEventListener('mouseleave', () => {
        icon.style.boxShadow = 'none';
    });
});

const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

/* Close menu when link clicked */
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});


hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

/* Close menu when link clicked */
document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});
