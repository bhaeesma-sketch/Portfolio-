import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Full-Stack Engineer & Software Architect</h4>
                <h5>Abdul Bhaees</h5>
              </div>
              <h3>5+ Years Experience</h3>
            </div>
            <p>
              <b>Specializing in High-Performance Digital Infrastructure & System Design</b>
              <br /><br />
              <b>Executive Summary</b>
              <br />
              A strategic Senior Full-Stack Engineer with over 5 years of experience architecting mission-critical web ecosystems and industrial-grade software solutions. Based in Muscat and Dubai, I specialize in bridging the gap between premium user experiences and robust, high-availability backends. My engineering philosophy focuses on system integrity, offline-first data persistence, and secure, scalable architecture for the luxury and retail sectors.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
