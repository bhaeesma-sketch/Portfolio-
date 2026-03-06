import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const ScrollProgressBar = () => {
    const barRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        gsap.to(barRef.current, {
            width: "100%",
            ease: "none",
            scrollTrigger: {
                trigger: document.body,
                start: "top top",
                end: "bottom bottom",
                scrub: 0.3,
            },
        });
    }, []);

    return (
        <div className="scroll-progress-track">
            <div className="scroll-progress-fill" ref={barRef}></div>
        </div>
    );
};

export default ScrollProgressBar;
