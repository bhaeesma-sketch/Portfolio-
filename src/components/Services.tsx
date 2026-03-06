import { useEffect } from "react";
import "./styles/Services.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
    MdCode,
    MdStorage,
    MdArchitecture,
    MdShoppingCart,
    MdSpeed,
} from "react-icons/md";

gsap.registerPlugin(ScrollTrigger);

const services = [
    {
        icon: <MdCode />,
        title: "Full-Stack Web Development",
        desc: "End-to-end web applications built with React, Next.js, Node.js, and modern frameworks for scalable, high-performance solutions.",
    },
    {
        icon: <MdStorage />,
        title: "API Design & Integration",
        desc: "RESTful and GraphQL APIs engineered for reliability, security, and seamless third-party integrations.",
    },
    {
        icon: <MdArchitecture />,
        title: "System Architecture & Consulting",
        desc: "Strategic system design focusing on high-availability, offline-first persistence, and scalable cloud infrastructure.",
    },
    {
        icon: <MdShoppingCart />,
        title: "E-Commerce Solutions",
        desc: "Premium digital storefronts with secure payment processing, inventory management, and luxury-grade user experiences.",
    },
    {
        icon: <MdSpeed />,
        title: "Performance Optimization",
        desc: "Core Web Vitals tuning, code splitting, caching strategies, and server optimization for blazing-fast load times.",
    },
];

const Services = () => {
    useEffect(() => {
        gsap.utils.toArray<HTMLElement>(".service-card").forEach((card, i) => {
            gsap.fromTo(
                card,
                { opacity: 0, y: 50, scale: 0.95 },
                {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    duration: 0.7,
                    delay: i * 0.1,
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
        <div className="services-section section-container" id="services">
            <div className="services-container">
                <h2 className="title">
                    My <span>Services</span>
                </h2>
                <div className="services-grid">
                    {services.map((service, i) => (
                        <div className="service-card" key={i} data-magnetic="0.2">
                            <div className="service-icon">{service.icon}</div>
                            <h3>{service.title}</h3>
                            <p>{service.desc}</p>
                            <div className="service-glow"></div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Services;
