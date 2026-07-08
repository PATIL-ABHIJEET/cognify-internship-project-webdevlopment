/**
 * ==========================================================================
 * COGNIFYZ TECHNOLOGIES - MAIN PRODUCTION SCRIPT ENGINE
 * Architected by Senior Frontend Engineer / Creative Director
 * ==========================================================================
 */

document.addEventListener("DOMContentLoaded", () => {
    // Initialize Core Modules
    initLoadingScreen();
    initCustomCursor();
    initScrollProgress();
    initNavbarSticky();
    initParticlesEngine();
    initTypedAnimation();
    initGSApRevealSystem();
    initCounterEngine();
    initBentoSpotlight();
    initTimelineTriggers();
    initLightboxGallery();
    initTestimonialCarousel();
    initFaqAccordion();
});

/* ==========================================================================
   01. INITIALIZING SCREEN LOGIC (LOADER PERFORMANCE)
   ========================================================================== */
function initLoadingScreen() {
    const loader = document.getElementById("loading-screen");
    const bar = document.getElementById("loaderBar");
    if (!loader || !bar) return;

    let progress = 0;
    const interval = setInterval(() => {
        progress += Math.floor(Math.random() * 15) + 5;
        if (progress >= 100) {
            progress = 100;
            clearInterval(interval);
            
            // Premium Page Entry Transition
            gsap.to(loader, {
                opacity: 0,
                duration: 0.8,
                ease: "power3.inOut",
                onComplete: () => {
                    loader.style.display = "none";
                    // Trigger AOS Framework following asset settlement
                    AOS.init({
                        duration: 1000,
                        once: true,
                        mirror: false,
                        offset: 50,
                        disable: 'mobile'
                    });
                }
            });
        }
        bar.style.width = `${progress}%`;
    }, 45);
}

/* ==========================================================================
   02. HIGH-FIDELITY CURSOR TRAIL & INTERACTIVE MATRICES
   ========================================================================== */
function initCustomCursor() {
    const follower = document.querySelector(".custom-cursor-follower");
    if (!follower) return;

    let posX = 0, posY = 0;
    let mouseX = 0, mouseY = 0;

    // Smooth dampening interpolation
    gsap.to({}, {
        duration: 0.016,
        repeat: -1,
        onRepeat: () => {
            posX += (mouseX - posX) * 0.08;
            posY += (mouseY - posY) * 0.08;
            
            gsap.set(follower, {
                css: {
                    left: posX,
                    top: posY
                }
            });
        }
    });

    window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    // Handle Premium Magnetic Hover Micro-interactions
    const interactiveElements = document.querySelectorAll(".btn-magnetic, .bento-card, .nav-link, .gallery-item");
    interactiveElements.forEach(elem => {
        elem.addEventListener("mouseenter", () => {
            gsap.to(follower, { scale: 1.5, backgroundColor: "rgba(138,92,255,0.18)", duration: 0.3 });
        });
        elem.addEventListener("mouseleave", () => {
            gsap.to(follower, { scale: 1, backgroundColor: "rgba(79,140,255,0.12)", duration: 0.3 });
        });
    });
}

/* ==========================================================================
   03. SCROLL PROGRESS MATRIX ENGINE
   ========================================================================== */
function initScrollProgress() {
    const progressBar = document.getElementById("scrollProgress");
    const backToTopBtn = document.getElementById("backToTopBtn");
    
    window.addEventListener("scroll", () => {
        const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
        if (totalHeight <= 0) return;
        
        const progress = (window.pageYOffset / totalHeight) * 100;
        if (progressBar) progressBar.style.width = `${progress}%`;
        
        // Control Back-to-Top Floating Visibility
        if (backToTopBtn) {
            if (window.pageYOffset > 400) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            gsap.to(window, { scrollTo: 0, duration: 1, ease: "power4.inOut" });
        });
    }
}

/* ==========================================================================
   04. NAVBAR TRANSITIONS & SCROLL DECORATORS
   ========================================================================== */
function initNavbarSticky() {
    const navbar = document.getElementById("mainNavbar");
    if (!navbar) return;

    window.addEventListener("scroll", () => {
        if (window.scrollY > 40) {
            navbar.classList.add("scrolled");
        } else {
            navbar.classList.remove("scrolled");
        }
    });
}

/* ==========================================================================
   05. PARTICLES SPACE ENGINE LAYER
   ========================================================================== */
function initParticlesEngine() {
    if (typeof particlesJS === "undefined") return;
    
    particlesJS("particles-js", {
        "particles": {
            "number": { "value": 40, "density": { "enable": true, "value_area": 900 } },
            "color": { "value": "#4F8CFF" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.15, "random": true, "anim": { "enable": true, "speed": 0.5, "opacity_min": 0.05, "sync": false } },
            "size": { "value": 2, "random": true, "anim": { "enable": false } },
            "line_linked": { "enable": true, "distance": 150, "color": "#8A5CFF", "opacity": 0.05, "width": 1 },
            "move": { "enable": true, "speed": 0.8, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": false }, "onclick": { "enable": false }, "resize": true }
        },
        "retina_detect": true
    });
}

/* ==========================================================================
   06. TYPED TEXT GRAPHIC REVELATIONS
   ========================================================================== */
function initTypedAnimation() {
    const target = document.getElementById("typed-target");
    if (!target || typeof Typed === "undefined") return;

    new Typed("#typed-target", {
        strings: [
            "Semantic HTML5 Clean Architectures.",
            "Advanced CSS Responsive Layouts.",
            "Asynchronous Vanilla JS Mechanics.",
            "High-Performance Production Workflows."
        ],
        typeSpeed: 50,
        backSpeed: 30,
        backDelay: 2000,
        loop: true,
        showCursor: true,
        cursorChar: "|"
    });
}

/* ==========================================================================
   07. GSAP SCROLLTRIGGER VIEWPORT REVEAL LOGIC
   ========================================================================== */
function initGSApRevealSystem() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;
    gsap.registerPlugin(ScrollTrigger);

    // Premium Aurora Micro Positioning Shifts during Scroll
    gsap.to(".aurora-blob-1", {
        scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1.5 },
        x: "15vw", y: "20vh", rotation: 120
    });
    gsap.to(".aurora-blob-2", {
        scrollTrigger: { trigger: "body", start: "top top", end: "bottom bottom", scrub: 1.5 },
        x: "-10vw", y: "-25vh", rotation: -90
    });

    // Sequential Section Header Inward Reveal Sequences
    const headers = document.querySelectorAll(".section-header");
    headers.forEach(header => {
        gsap.fromTo(header.querySelectorAll(".section-title, .section-subtitle"), 
            { opacity: 0, y: 30 },
            { 
                opacity: 1, y: 0, duration: 0.8, ease: "power2.out", stagger: 0.2,
                scrollTrigger: { trigger: header, start: "top 85%" }
            }
        );
    });
}

/* ==========================================================================
   08. METRIC ASYNC COUNTER ANIMATION PLATFORM
   ========================================================================== */
function initCounterEngine() {
    const counterElements = document.querySelectorAll(".counter-element");
    
    const countUp = (entry) => {
        const target = +entry.getAttribute("data-target");
        const current = +entry.innerText;
        const speed = target / 60; // Standardized Frame Velocity

        if (current < target) {
            entry.innerText = Math.ceil(current + speed);
            setTimeout(() => countUp(entry), 20);
        } else {
            entry.innerText = target;
        }
    };

    const counterObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                countUp(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counterElements.forEach(element => counterObserver.observe(element));
}

/* ==========================================================================
   09. BENTO SPOTLIGHT MATRIX TRACKER
   ========================================================================== */
function initBentoSpotlight() {
    const cards = document.querySelectorAll(".feature-spotlight");
    
    cards.forEach(card => {
        const tracker = card.querySelector(".bento-glow-tracker");
        
        card.addEventListener("mousemove", (e) => {
            if (!tracker) return;
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            tracker.style.setProperty("--x", `${x}px`);
            tracker.style.setProperty("--y", `${y}px`);
        });
    });
}

/* ==========================================================================
   10. TIMELINE CONNECTIVE SCROLL LAYOUTS
   ========================================================================== */
function initTimelineTriggers() {
    if (typeof gsap === "undefined" || typeof ScrollTrigger === "undefined") return;

    const blocks = document.querySelectorAll(".timeline-block-item");
    blocks.forEach(block => {
        gsap.fromTo(block.querySelector(".timeline-card-panel"),
            { opacity: 0, x: block.classList.contains("alignment-marker-left") ? -40 : 40 },
            {
                opacity: 1, x: 0, duration: 0.7, ease: "power2.out",
                scrollTrigger: { trigger: block, start: "top 80%" }
            }
        );
        gsap.fromTo(block.querySelector(".timeline-node-checkpoint"),
            { scale: 0, opacity: 0 },
            {
                scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)",
                scrollTrigger: { trigger: block, start: "top 80%" }
            }
        );
    });
}

/* ==========================================================================
   11. DIGITAL LIGHTBOX INTERACTIVE COMPONENT
   ========================================================================== */
const lightbox = document.getElementById("customLightbox");
const lightboxImg = document.getElementById("lightboxTargetImg");

function openLightbox(imageSrc) {
    if (!lightbox || !lightboxImg) return;
    lightboxImg.src = imageSrc;
    lightbox.style.display = "block";
    document.body.style.overflow = "hidden"; // Retain interface viewport coordinates
    gsap.fromTo(lightbox, { opacity: 0 }, { opacity: 1, duration: 0.3, ease: "power2.out" });
}

function closeLightbox() {
    if (!lightbox) return;
    gsap.to(lightbox, {
        opacity: 0, duration: 0.3, ease: "power2.inOut",
        onComplete: () => {
            lightbox.style.display = "none";
            document.body.style.overflow = "auto";
        }
    });
}

function initLightboxGallery() {
    // Escape Key Termination Routines
    window.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && lightbox && lightbox.style.display === "block") {
            closeLightbox();
        }
    });
}

/* ==========================================================================
   12. SLIDING ALUMNI CAROUSEL CONTROLS
   ========================================================================== */
function initTestimonialCarousel() {
    const slider = document.getElementById("testimonialSlider");
    const btnPrev = document.getElementById("btnPrevTestimonial");
    const btnNext = document.getElementById("btnNextTestimonial");
    if (!slider || !btnPrev || !btnNext) return;

    let index = 0;
    
    function updateSliderPosition() {
        const slides = document.querySelectorAll(".testimonial-slide-card");
        if (slides.length === 0) return;
        
        // Dynamic adaptive sizing metric metrics
        const slideWidth = slides[0].getBoundingClientRect().width;
        gsap.to(slider, {
            x: -(index * slideWidth),
            duration: 0.6,
            ease: "power3.out"
        });
    }

    btnNext.addEventListener("click", () => {
        const slides = document.querySelectorAll(".testimonial-slide-card");
        index = (index + 1) % slides.length;
        updateSliderPosition();
    });

    btnPrev.addEventListener("click", () => {
        const slides = document.querySelectorAll(".testimonial-slide-card");
        index = (index - 1 + slides.length) % slides.length;
        updateSliderPosition();
    });

    // Realign bounds during hardware reconfiguration events
    window.addEventListener("resize", updateSliderPosition);
}

/* ==========================================================================
   13. FAQ ACCORDION ENGINE MECHANICS
   ========================================================================== */
function initFaqAccordion() {
    const triggers = document.querySelectorAll(".faq-accordion-trigger");
    
    triggers.forEach(trigger => {
        trigger.addEventListener("click", () => {
            const currentItem = trigger.parentElement;
            const contentPanel = currentItem.querySelector(".faq-accordion-content-panel");
            const isActive = currentItem.classList.contains("active");
            
            // Terminate neighboring active panels (Single-open pattern specs)
            document.querySelectorAll(".faq-accordion-item").forEach(item => {
                item.classList.remove("active");
                const panel = item.querySelector(".faq-accordion-content-panel");
                if (panel) panel.style.maxHeight = null;
            });
            
            if (!isActive) {
                currentItem.classList.add("active");
                contentPanel.style.maxHeight = contentPanel.scrollHeight + "px";
            }
        });
    });
}

/* ==========================================================================
   14. ASYNC FORM INTERFACE PACKET TRANSMISSIONS
   ========================================================================== */
function handleFormSubmission(event) {
    event.preventDefault();
    
    const name = document.getElementById("applicantName")?.value;
    const email = document.getElementById("applicantEmail")?.value;
    const github = document.getElementById("applicantGithub")?.value;
    
    if (!name || !email || !github) return;

    // Simulation of asymmetric TLS payload packet transmissions
    const submitButton = event.target.querySelector("button[type='submit']");
    const structuralDefaultText = submitButton.innerHTML;
    
    submitButton.disabled = true;
    submitButton.innerHTML = `Encrypting Transmission Payload <i class="fa-solid fa-circle-notch fa-spin ms-2"></i>`;

    setTimeout(() => {
        submitButton.innerHTML = `Payload Transmitted Securely <i class="fa-solid fa-check-double ms-2"></i>`;
        alert(`Application Gateway Acknowledged: Welcome aboard, ${name}. Our Engineering Review Committee will evaluate your GitHub Repository details.`);
        
        // Cleanse current instance variables
        event.target.reset();
        
        setTimeout(() => {
            submitButton.disabled = false;
            submitButton.innerHTML = structuralDefaultText;
        }, 2000);
    }, 1800);
}