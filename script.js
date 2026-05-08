/* ============================================
   TECNO JOSS
   ============================================ */

gsap.registerPlugin(ScrollTrigger);

const model = document.querySelector("#product-model");

// ---- 1. Gradiente SVG para el anillo ----
const svgDefs = document.createElementNS("http://www.w3.org/2000/svg", "defs");
svgDefs.innerHTML = `
  <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
    <stop offset="0%" stop-color="#38bdf8"/>
    <stop offset="100%" stop-color="#818cf8"/>
  </linearGradient>
`;
document.querySelector(".ring-svg")?.prepend(svgDefs);

// ---- 2. Barra de progreso de scroll ----
const scrollFill = document.getElementById("scrollFill");
window.addEventListener("scroll", () => {
    const p = window.scrollY / (document.body.scrollHeight - window.innerHeight);
    if (scrollFill) scrollFill.style.width = (p * 100) + "%";
}, { passive: true });

// ---- 3. Hero entra al cargar ----
window.addEventListener("DOMContentLoaded", () => {
    setTimeout(() => document.querySelector(".hero-content")?.classList.add("visible"), 200);
});

// ---- 4 & 5. Modelo 3D: rotación + animación interna ----
// La animación del .glb se llama 'CINEMA_4D_Main' y dura ~6.17s
// Necesita estar activa para que model.duration esté disponible

model.addEventListener("load", () => {
    // Activar la animación pero pausarla de inmediato para control manual
    model.animationName = "CINEMA_4D_Main";
    model.play();
    // Pequeño delay para que model.duration se inicialice
    setTimeout(() => {
        model.pause();
        model.currentTime = 0;
        initScrollControl();
    }, 100);
});

function initScrollControl() {
    const dur = model.duration; // ~6.17 segundos

    // Rotación de cámara con GSAP scrub
    gsap.to({}, {
        scrollTrigger: {
            trigger: "main",
            start: "top top",
            end: "bottom bottom",
            scrub: 1,
            onUpdate: (self) => {
                const deg = self.progress * 360;
                model.cameraOrbit = `${deg}deg 75deg auto`;
            }
        }
    });

    // Animación interna (tapa abre + auriculares salen) controlada por scroll
    window.addEventListener("scroll", () => {
        if (dur <= 0) return;
        const progress = window.scrollY / (document.body.scrollHeight - window.innerHeight);
        model.currentTime = Math.min(progress * dur, dur);
    }, { passive: true });
}

// ---- 6. Cards con IntersectionObserver ----
const cardObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            if (entry.target.classList.contains("cta-card")) animateBatteryRing();
        } else {
            entry.target.classList.remove("visible");
        }
    });
}, { threshold: 0.2, rootMargin: "0px 0px -50px 0px" });

document.querySelectorAll(".glass-card").forEach(card => cardObserver.observe(card));

// ---- 7. Anillo de batería ----
function animateBatteryRing() {
    const ring = document.getElementById("batteryRing");
    if (!ring) return;
    const offset = 314 * (1 - 0.83);
    ring.style.transition = "stroke-dashoffset 1.8s cubic-bezier(0.4,0,0.2,1)";
    ring.style.strokeDashoffset = offset;
    ring.setAttribute("stroke", "url(#ringGrad)");
}

// ---- 8. Parallax orbs ----
window.addEventListener("scroll", () => {
    const y = window.scrollY;
    document.querySelector(".glow-1")?.style.setProperty("transform", `translate(${y*0.04}px,${-y*0.06}px)`);
    document.querySelector(".glow-2")?.style.setProperty("transform", `translate(${-y*0.03}px,${y*0.04}px)`);
    document.querySelector(".glow-3")?.style.setProperty("transform", `translate(${y*0.05}px,${y*0.02}px)`);
}, { passive: true });

// ---- 9. Nav oscurece al scroll ----
const navbar = document.getElementById("navbar");
window.addEventListener("scroll", () => {
    navbar?.style.setProperty("background",
        window.scrollY > 50 ? "rgba(3,6,15,0.88)" : "rgba(3,6,15,0.55)"
    );
}, { passive: true });

// ---- 10. WhatsApp ----
function openWhatsApp() {
    const msg = encodeURIComponent("Hola! Me interesa comprar los AirPods 2da Gen🎧");
    window.open(`https://wa.me/50587648048?text=${msg}`, "_blank");
}

// ---- 11. Feedback táctil botón ----
const buyBtn = document.querySelector(".buy-btn");
if (buyBtn) {
    buyBtn.addEventListener("touchstart", () => { buyBtn.style.transform = "scale(0.97)"; }, { passive: true });
    buyBtn.addEventListener("touchend",   () => { buyBtn.style.transform = "scale(1)"; },   { passive: true });
}

// ---- 12. Stat pills stagger ----
gsap.from(".stat-pill", { y: 20, opacity: 0, stagger: 0.1, duration: 0.6, delay: 0.8, ease: "power2.out" });