import { useEffect } from "react";
import "./styles/StackBreakdown.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const categories = [
    {
        title: "Frontend",
        color: "#c2a4ff",
        tools: ["React", "Next.js", "TypeScript", "GSAP", "Three.js", "HTML5", "CSS3", "Tailwind"],
    },
    {
        title: "Backend",
        color: "#7b5cff",
        tools: ["Node.js", "Express.js", "PHP", "REST APIs", "GraphQL", "WebSockets"],
    },
    {
        title: "Database",
        color: "#a87cff",
        tools: ["MySQL", "PostgreSQL", "MongoDB", "Redis", "Firebase"],
    },
    {
        title: "DevOps & Tools",
        color: "#6a1bff",
        tools: ["Docker", "AWS", "Git", "CI/CD", "Nginx", "Linux"],
    },
];

const StackBreakdown = () => {
    useEffect(() => {
        gsap.utils.toArray<HTMLElement>(".stack-category").forEach((cat, i) => {
            gsap.fromTo(
                cat,
                { opacity: 0, x: -40 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.7,
                    delay: i * 0.1,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: cat,
                        start: "top 85%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        });

        // Animate tool pills with wave stagger
        document.querySelectorAll(".stack-category").forEach((cat) => {
            const pills = cat.querySelectorAll(".stack-pill");
            gsap.fromTo(
                pills,
                { opacity: 0, scale: 0.8, y: 15 },
                {
                    opacity: 1,
                    scale: 1,
                    y: 0,
                    duration: 0.4,
                    stagger: 0.05,
                    ease: "back.out(1.7)",
                    scrollTrigger: {
                        trigger: cat,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        });
    }, []);

    return (
        <div className="stack-section section-container">
            <div className="stack-container">
                <h2 className="title">
                    Tech <span>Stack</span>
                </h2>
                <div className="stack-grid">
                    {categories.map((cat, i) => (
                        <div className="stack-category" key={i}>
                            <div className="stack-header">
                                <div
                                    className="stack-dot"
                                    style={{ backgroundColor: cat.color }}
                                ></div>
                                <h3>{cat.title}</h3>
                            </div>
                            <div className="stack-pills">
                                {cat.tools.map((tool, j) => (
                                    <span
                                        className="stack-pill"
                                        key={j}
                                        style={{ borderColor: cat.color + "33" }}
                                        data-magnetic="0.2"
                                    >
                                        {tool}
                                    </span>
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default StackBreakdown;
