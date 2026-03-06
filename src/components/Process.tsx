import { useEffect } from "react";
import "./styles/Process.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const steps = [
    {
        num: "01",
        title: "Discovery",
        desc: "Understanding your goals, audience, and technical requirements through in-depth consultation.",
    },
    {
        num: "02",
        title: "Design",
        desc: "Wireframing and prototyping premium user interfaces tailored to your brand identity.",
    },
    {
        num: "03",
        title: "Develop",
        desc: "Building robust, scalable code with modern frameworks and best engineering practices.",
    },
    {
        num: "04",
        title: "Test",
        desc: "Rigorous quality assurance across devices, browsers, and performance benchmarks.",
    },
    {
        num: "05",
        title: "Deploy",
        desc: "Seamless launch with CI/CD pipelines, cloud hosting, and monitoring setup.",
    },
    {
        num: "06",
        title: "Support",
        desc: "Ongoing maintenance, updates, and optimization to keep your product running at peak.",
    },
];

const Process = () => {
    useEffect(() => {
        // Animate the process line
        gsap.fromTo(
            ".process-line-fill",
            { height: "0%" },
            {
                height: "100%",
                ease: "none",
                scrollTrigger: {
                    trigger: ".process-steps",
                    start: "top 70%",
                    end: "bottom 50%",
                    scrub: 0.5,
                },
            }
        );

        // Animate each step
        gsap.utils.toArray<HTMLElement>(".process-step").forEach((step, i) => {
            gsap.fromTo(
                step,
                { opacity: 0, x: i % 2 === 0 ? -40 : 40 },
                {
                    opacity: 1,
                    x: 0,
                    duration: 0.7,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: step,
                        start: "top 80%",
                        toggleActions: "play none none reverse",
                    },
                }
            );
        });
    }, []);

    return (
        <div className="process-section section-container">
            <div className="process-container">
                <h2 className="title">
                    How I <span>Work</span>
                </h2>
                <div className="process-steps">
                    <div className="process-line">
                        <div className="process-line-fill"></div>
                    </div>
                    {steps.map((step, i) => (
                        <div
                            className={`process-step ${i % 2 === 0 ? "step-left" : "step-right"}`}
                            key={i}
                        >
                            <div className="process-dot"></div>
                            <div className="process-card">
                                <span className="process-num">{step.num}</span>
                                <h3>{step.title}</h3>
                                <p>{step.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Process;
