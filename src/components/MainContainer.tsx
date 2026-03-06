import { lazy, PropsWithChildren, Suspense, useEffect, useState } from "react";
import About from "./About";
import Career from "./Career";
import Contact from "./Contact";
import Cursor from "./Cursor";
import Landing from "./Landing";
import Navbar from "./Navbar";
import SocialIcons from "./SocialIcons";
import WhatIDo from "./WhatIDo";
import Work from "./Work";
import setSplitText from "./utils/splitText";
import Services from "./Services";
import StatsCounter from "./StatsCounter";
import StackBreakdown from "./StackBreakdown";
import Process from "./Process";
import Testimonials from "./Testimonials";
import ScrollProgressBar from "./ScrollProgressBar";
import CursorParticles from "./CursorParticles";
import MarqueeDivider from "./MarqueeDivider";

const TechStack = lazy(() => import("./TechStack"));

const MainContainer = ({ children }: PropsWithChildren) => {
  const [isDesktopView, setIsDesktopView] = useState<boolean>(
    window.innerWidth > 1024
  );

  useEffect(() => {
    const resizeHandler = () => {
      setSplitText();
      setIsDesktopView(window.innerWidth > 1024);
    };
    resizeHandler();
    window.addEventListener("resize", resizeHandler);
    return () => {
      window.removeEventListener("resize", resizeHandler);
    };
  }, [isDesktopView]);

  return (
    <div className="container-main">
      <ScrollProgressBar />
      {isDesktopView && <CursorParticles />}
      <Cursor />
      <Navbar />
      <SocialIcons />
      {isDesktopView && children}
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <div className="container-main">
            <Landing>{!isDesktopView && children}</Landing>
            <About />
            <StatsCounter />
            <MarqueeDivider
              texts={["FULL-STACK", "ARCHITECTURE", "PERFORMANCE", "SCALABILITY", "DESIGN"]}
              direction="left"
            />
            <Services />
            <WhatIDo />
            <MarqueeDivider
              texts={["REACT", "NODE.JS", "TYPESCRIPT", "NEXT.JS", "POSTGRESQL", "DOCKER"]}
              direction="right"
            />
            <StackBreakdown />
            <Career />
            <MarqueeDivider
              texts={["DISCOVER", "DESIGN", "DEVELOP", "TEST", "DEPLOY", "SUPPORT"]}
              direction="left"
            />
            <Process />
            <Work />
            {isDesktopView && (
              <Suspense fallback={<div>Loading....</div>}>
                <TechStack />
              </Suspense>
            )}
            <MarqueeDivider
              texts={["CLIENT REVIEWS", "TESTIMONIALS", "TRUST", "QUALITY", "EXCELLENCE"]}
              direction="right"
            />
            <Testimonials />
            <Contact />
          </div>
        </div>
      </div>
    </div>
  );
};

export default MainContainer;
