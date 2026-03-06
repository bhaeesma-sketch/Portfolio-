import { useEffect } from "react";
import "./styles/Testimonials.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
    {
        quote:
            "Abdul delivered an exceptional e-commerce platform that exceeded our expectations. His attention to detail and system architecture knowledge is outstanding.",
        name: "Client from Dubai",
        role: "E-Commerce Business Owner",
    },
    {
        quote:
            "Working with Abdul was seamless. He built a robust backend API that handles thousands of requests daily without any issues. Highly recommended.",
        name: "Client from Muscat",
        role: "Tech Startup Founder",
    },
    {
        quote:
            "His ability to bridge design and engineering is rare. Abdul transformed our vision into a premium digital experience that our users love.",
        name: "Client from UAE",
        role: "Creative Director",
    },
];

const Testimonials = () => {
    useEffect(() => {
        gsap.utils.toArray<HTMLElement>(".testimonial-card").forEach((card, i) => {
            gsap.fromTo(
                card,
                { opacity: 0, y: 40, scale: 0.97 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.8,
                    delay: i * 0.15,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: card,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        });
    }, []);

    return (
        <div className="testimonials-section section-container">
            <div className="testimonials-container">
                <h2 className="title">
                    Client <span>Reviews</span>
                </h2>
                <div className="testimonials-grid">
                    {testimonials.map((t, i) => (
                        <div className="testimonial-card" key={i}>
                            <div className="testimonial-quote">"</div>
                            <p>{t.quote}</p>
                            <div className="testimonial-author">
                                <div className="testimonial-avatar">
                                    {t.name.charAt(0)}
                                </div>
                                <div>
                                    <h4>{t.name}</h4>
                                    <span>{t.role}</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Testimonials;
