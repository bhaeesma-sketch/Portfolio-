import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export function initScrollAnimations() {
    // ─── About section fade-in ───
    gsap.fromTo(
        ".about-section",
        { opacity: 0, y: 60 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".about-section",
                start: "top 80%",
                toggleActions: "play none none reverse",
            },
        }
    );

    // ─── Career timeline bar grows as you scroll ───
    gsap.to(".career-timeline", {
        maxHeight: "100%",
        duration: 1,
        ease: "none",
        scrollTrigger: {
            trigger: ".career-section",
            start: "top 60%",
            end: "bottom 40%",
            scrub: 0.5,
        },
    });

    // ─── Career info boxes slide in from left ───
    gsap.utils.toArray<HTMLElement>(".career-info-box").forEach((box, i) => {
        gsap.fromTo(
            box,
            {
                opacity: 0,
                x: i % 2 === 0 ? -60 : 60,
                y: 30,
            },
            {
                opacity: 1,
                x: 0,
                y: 0,
                duration: 0.8,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: box,
                    start: "top 85%",
                    toggleActions: "play none none reverse",
                },
            }
        );
    });

    // ─── Contact section staggered entrance ───
    gsap.fromTo(
        ".contact-container",
        { opacity: 0, y: 50 },
        {
            opacity: 1,
            y: 0,
            duration: 1,
            ease: "power3.out",
            scrollTrigger: {
                trigger: ".contact-section",
                start: "top 75%",
                toggleActions: "play none none reverse",
            },
        }
    );

    gsap.utils.toArray<HTMLElement>(".contact-box").forEach((box, i) => {
        gsap.fromTo(
            box,
            { opacity: 0, y: 40 },
            {
                opacity: 1,
                y: 0,
                duration: 0.7,
                delay: i * 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: ".contact-section",
                    start: "top 70%",
                    toggleActions: "play none none reverse",
                },
            }
        );
    });

    // ─── What I Do section heading parallax ───
    gsap.fromTo(
        ".what-box:first-child .title",
        { y: 0 },
        {
            y: -40,
            ease: "none",
            scrollTrigger: {
                trigger: ".whatIDO",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        }
    );

    // ─── Work section heading parallax ───
    gsap.fromTo(
        ".work-section h2",
        { y: 0 },
        {
            y: -30,
            ease: "none",
            scrollTrigger: {
                trigger: ".work-section",
                start: "top bottom",
                end: "top top",
                scrub: 1,
            },
        }
    );

    // ─── Navbar background blur on scroll ───
    ScrollTrigger.create({
        trigger: ".about-section",
        start: "top 90%",
        onEnter: () => {
            gsap.to(".header", {
                backdropFilter: "blur(10px)",
                backgroundColor: "rgba(11, 8, 12, 0.7)",
                duration: 0.5,
            });
        },
        onLeaveBack: () => {
            gsap.to(".header", {
                backdropFilter: "blur(0px)",
                backgroundColor: "transparent",
                duration: 0.5,
            });
        },
    });

    // ─── Scroll-driven background color morph ───
    const sections = [
        { trigger: ".about-section", color: "#0b080c" },      // default dark
        { trigger: ".services-section", color: "#0d0a14" },    // dark purple
        { trigger: ".whatIDO", color: "#080b12" },             // deep blue
        { trigger: ".stack-section", color: "#0c0812" },       // midnight
        { trigger: ".career-section", color: "#0a0d10" },      // dark teal
        { trigger: ".process-section", color: "#0d0a14" },     // dark purple
        { trigger: ".work-section", color: "#0b080c" },        // back to default
        { trigger: ".testimonials-section", color: "#0c0912" },// plum
        { trigger: ".contact-section", color: "#0b080c" },     // default
    ];

    sections.forEach((s) => {
        ScrollTrigger.create({
            trigger: s.trigger,
            start: "top 60%",
            onEnter: () => {
                gsap.to("body", { backgroundColor: s.color, duration: 1.2, ease: "power2.inOut" });
            },
            onEnterBack: () => {
                gsap.to("body", { backgroundColor: s.color, duration: 1.2, ease: "power2.inOut" });
            },
        });
    });

    // ─── Clip-path reveal on sections ───
    const clipSections = document.querySelectorAll(
        ".services-section, .stack-section, .process-section, .testimonials-section"
    );
    clipSections.forEach((section) => {
        gsap.fromTo(
            section,
            { clipPath: "circle(0% at 50% 50%)" },
            {
                clipPath: "circle(100% at 50% 50%)",
                duration: 1,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: section,
                    start: "top 80%",
                    toggleActions: "play none none reverse",
                },
            }
        );
    });

    // ─── Staggered parallax depth on service cards ───
    gsap.utils.toArray<HTMLElement>(".service-card").forEach((card, i) => {
        const speed = 20 + (i % 3) * 15; // Different speeds
        gsap.to(card, {
            y: -speed,
            ease: "none",
            scrollTrigger: {
                trigger: ".services-section",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });
    });

    // ─── Staggered parallax on stack categories ───
    gsap.utils.toArray<HTMLElement>(".stack-category").forEach((cat, i) => {
        const speed = 15 + (i % 2) * 20;
        gsap.to(cat, {
            y: -speed,
            ease: "none",
            scrollTrigger: {
                trigger: ".stack-section",
                start: "top bottom",
                end: "bottom top",
                scrub: 1,
            },
        });
    });
}

