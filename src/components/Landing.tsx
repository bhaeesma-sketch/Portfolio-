import { PropsWithChildren, useEffect, useRef } from "react";
import "./styles/Landing.css";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";

const scrambleText = (el: HTMLElement, finalText: string, delay: number) => {
  let iteration = 0;
  const speed = 40;
  const totalIterations = finalText.length * 3;

  setTimeout(() => {
    const interval = setInterval(() => {
      el.textContent = finalText
        .split("")
        .map((char, i) => {
          if (char === " ") return " ";
          if (i < iteration / 3) return finalText[i];
          return CHARS[Math.floor(Math.random() * CHARS.length)];
        })
        .join("");

      iteration++;
      if (iteration > totalIterations) {
        clearInterval(interval);
        el.textContent = finalText;
      }
    }, speed);
  }, delay);
};

const Landing = ({ children }: PropsWithChildren) => {
  const nameRef1 = useRef<HTMLSpanElement>(null);
  const nameRef2 = useRef<HTMLSpanElement>(null);
  const subtitleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    // Wait for loading screen to finish
    const timer = setTimeout(() => {
      if (nameRef1.current) scrambleText(nameRef1.current, "ABDUL", 300);
      if (nameRef2.current) scrambleText(nameRef2.current, "BHAEES", 600);
      if (subtitleRef.current) scrambleText(subtitleRef.current, "A Creative", 900);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <div className="landing-section" id="landingDiv">
        <div className="landing-container">
          <div className="landing-intro">
            <h2>Hello! I'm</h2>
            <h1>
              <span ref={nameRef1} className="scramble-text">ABDUL</span>
              <br />
              <span ref={nameRef2} className="scramble-text">BHAEES</span>
            </h1>
          </div>
          <div className="landing-info">
            <h3 ref={subtitleRef}>A Creative</h3>
            <h2 className="landing-info-h2">
              <div className="landing-h2-1">Designer</div>
              <div className="landing-h2-2">Developer</div>
            </h2>
            <h2>
              <div className="landing-h2-info">Developer</div>
              <div className="landing-h2-info-1">Designer</div>
            </h2>
          </div>
        </div>
        {children}
      </div>
    </>
  );
};

export default Landing;

