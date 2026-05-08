

/* ---- Esperar a que GSAP esté disponible (viene con defer) ---- */
function initGSAP() {
    if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
        setTimeout(initGSAP, 50);
        return;
    }
    gsap.registerPlugin(ScrollTrigger);

    const model = document.querySelector("#product-model");

    /* ---- Rotación cámara con GSAP scrub ---- */
    gsap.to({}, {
        scrollTrigger: {
            trigger: "main",
            start: "top top",
            end: "bottom bottom",
            scrub: 1.5,
            onUpdate(self) {
                model.cameraOrbit = `${self.progress * 360}deg 75deg auto`;
            }
        }
    });
}
initGSAP();

/* ----------------------------------------------------------------
   SCROLL: un único listener con requestAnimationFrame (throttle)
   Todos los efectos de scroll van aquí — no múltiples addEventListener
   ---------------------------------------------------------------- */
const model       = document.querySelector("#product-model");
const scrollFill  = document.getElementById("scrollFill");
const navbar      = document.getElementById("navbar");
const orb1        = document.querySelector(".glow-1");
const orb2        = document.querySelector(".glow-2");

let ticking = false;   // bandera para rAF throttle
let animDuration = 0;  // duración animación GLB

/* Animar GLB cuando carga */
model.addEventListener("load", () => {
    model.animationName = "CINEMA_4D_Main";
    model.play();
    setTimeout(() => {
        model.pause();
        model.currentTime = 0;
        animDuration = model.duration || 0;
    }, 100);
});

function onScroll() {
    const scrollY    = window.scrollY;
    const maxScroll  = document.body.scrollHeight - window.innerHeight;
    const progress   = scrollY / maxScroll;   // 0 → 1

    /* 1. Barra de progreso */
    if (scrollFill) scrollFill.style.width = (progress * 100) + "%";

    /* 2. Animación interna GLB (auriculares salen) */
    if (animDuration > 0) {
        model.currentTime = Math.min(progress * animDuration, animDuration);
    }

    /* 3. Nav — solo cambiar clase, CSS hace el trabajo */
    if (scrollY > 50) {
        navbar.classList.add("scrolled");
    } else {
        navbar.classList.remove("scrolled");
    }

    /* 4. Parallax orbs — translate puro (compositor, 0 paint) */
    if (orb1) orb1.style.transform = `translate(${scrollY * 0.04}px, ${-scrollY * 0.05}px)`;
    if (orb2) orb2.style.transform = `translate(${-scrollY * 0.03}px, ${scrollY * 0.04}px)`;

    ticking = false;
}

window.addEventListener("scroll", () => {
    if (!ticking) {
        requestAnimationFrame(onScroll);
        ticking = true;
    }
}, { passive: true });

/* ---- Nav scrolled via clase (sin inline style en scroll) ---- */
/* Agrega esto al CSS si no está:
   .glass-nav.scrolled { background: rgba(3,6,15,0.92); } */

/* ---- Hero entra al cargar ---- */
document.addEventListener("DOMContentLoaded", () => {
    /* requestIdleCallback da prioridad al render primero */
    const show = () => document.querySelector(".hero-content")?.classList.add("visible");
    if ("requestIdleCallback" in window) {
        requestIdleCallback(show, { timeout: 300 });
    } else {
        setTimeout(show, 200);
    }

    /* Stat pills con pequeña animación escalonada */
    const pills = document.querySelectorAll(".stat-pill");
    pills.forEach((p, i) => {
        p.style.opacity = "0";
        p.style.transform = "translateY(12px)";
        p.style.transition = `opacity 0.4s ease ${0.6 + i * 0.08}s, transform 0.4s ease ${0.6 + i * 0.08}s`;
        setTimeout(() => {
            p.style.opacity = "1";
            p.style.transform = "translateY(0)";
        }, 10);
    });
});

/* ---- Cards: IntersectionObserver (más eficiente que scroll listener) ---- */
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            /* Limpiar observer una vez visible para ahorrar recursos */
            if (!entry.target.classList.contains("cta-card")) {
                cardObserver.unobserve(entry.target);
            } else {
                animateBatteryRing();
                cardObserver.unobserve(entry.target);
            }
        }
    });
}, {
    threshold: 0.18,
    rootMargin: "0px 0px -40px 0px"
});

document.querySelectorAll(".glass-card").forEach(card => cardObserver.observe(card));

/* ---- Anillo batería ---- */
function animateBatteryRing() {
    const ring = document.getElementById("batteryRing");
    if (!ring) return;
    /* Pequeño delay para que el usuario lo vea animarse */
    setTimeout(() => {
        ring.style.strokeDashoffset = 314 * (1 - 0.83);
    }, 200);
}

/* ---- WhatsApp — cambia el número aquí ---- */
function openWhatsApp() {
    const num = "50587648048"; 
    const msg = encodeURIComponent("Hola! Me interesa comprar los AirPods 2da Gen de Tecno JOSS 🎧");
    window.open(`https://wa.me/${num}?text=${msg}`, "_blank", "noopener");
}

/* ---- Feedback táctil botón ---- */
const buyBtn = document.querySelector(".buy-btn");
if (buyBtn) {
    buyBtn.addEventListener("touchstart", () => {
        buyBtn.style.transform = "scale(0.97)";
    }, { passive: true });
    buyBtn.addEventListener("touchend", () => {
        buyBtn.style.transform = "";
    }, { passive: true });
}