import { useEffect, useRef } from "react";
import "./styles/StatsCounter.css";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 5, suffix: "+", label: "Years Experience" },
  { value: 50, suffix: "+", label: "Projects Completed" },
  { value: 20, suffix: "+", label: "Happy Clients" },
  { value: 99, suffix: "%", label: "Client Satisfaction" },
];

const StatsCounter = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const countRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    ScrollTrigger.create({
      trigger: section,
      start: "top 75%",
      once: true,
      onEnter: () => {
        stats.forEach((stat, i) => {
          const el = countRefs.current[i];
          if (!el) return;
          const obj = { val: 0 };
          gsap.to(obj, {
            val: stat.value,
            duration: 2,
            ease: "power2.out",
            delay: i * 0.15,
            onUpdate: () => {
              el.textContent = `${Math.round(obj.val)}${stat.suffix}`;
            },
          });
        });

        // Animate the stat items in
        gsap.fromTo(
          ".stat-item",
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: "power3.out",
          }
        );
      },
    });
  }, []);

  return (
    <div className="stats-section" ref={sectionRef}>
      <div className="stats-container section-container">
        {stats.map((stat, i) => (
          <div className="stat-item" key={i}>
            <span
              className="stat-number"
              ref={(el) => (countRefs.current[i] = el)}
            >
              0{stat.suffix}
            </span>
            <span className="stat-label">{stat.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StatsCounter;
