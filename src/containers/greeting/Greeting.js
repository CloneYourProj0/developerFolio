import React, {useContext} from "react";
import {Fade} from "react-reveal";
import "./Greeting.scss";
import landingPerson from "../../assets/lottie/landingPerson";
import DisplayLottie from "../../components/displayLottie/DisplayLottie";
import SocialMedia from "../../components/socialMedia/SocialMedia";
import {
  educationInfo,
  greeting,
  illustration,
  skillsSection,
  workExperiences
} from "../../portfolio";
import StyleContext from "../../contexts/StyleContext";

export default function Greeting() {
  const {isDark} = useContext(StyleContext);

  if (!greeting.displayGreeting) {
    return null;
  }

  const heroStats = [
    {
      value: String(workExperiences.experience.length).padStart(2, "0"),
      label: "career chapters"
    },
    {
      value: String(skillsSection.softwareSkills.length).padStart(2, "0"),
      label: "tools in rotation"
    },
    {
      value: String(educationInfo.schools.length).padStart(2, "0"),
      label: "academic milestones"
    }
  ];

  const heroTags = skillsSection.softwareSkills
    .slice(0, 6)
    .map(skill => skill.skillName.replace(/-/g, " "));

  return (
    <Fade bottom duration={1000} distance="40px">
      <section
        className={isDark ? "greet-main greeting-dark" : "greet-main"}
        id="greeting"
      >
        <div className="greet-shell">
          <div className="greeting-main">
            <div className="greeting-text-div">
              <div className="hero-kicker">{greeting.title}</div>
              <h1 className="greeting-text">
                <span className="greeting-name">{greeting.username}</span>
                <span className="greeting-text-accent">
                  Web, mobile, and product systems.
                </span>
              </h1>
              <p className="greeting-text-p">{greeting.subTitle}</p>

              <div className="hero-actions">
                <a href="#contact" className="hero-button hero-button-primary">
                  Start a conversation
                </a>
                {greeting.resumeLink && (
                  <a
                    href={require("./resume.pdf")}
                    download="Resume.pdf"
                    className="hero-button hero-button-secondary"
                  >
                    Download resume
                  </a>
                )}
              </div>

              <div id="resume" className="empty-div"></div>

              <div className="hero-social-block">
                <span className="hero-social-label">Find me on</span>
                <SocialMedia />
              </div>

              <div className="hero-anchor-links">
                <a href="#skills">Explore skills</a>
                <a href="#experience">See experience</a>
                <a href="#contact">Get in touch</a>
              </div>

              <div className="hero-metrics">
                {heroStats.map(stat => (
                  <div key={stat.label} className="hero-metric-card">
                    <span className="hero-metric-value">{stat.value}</span>
                    <span className="hero-metric-label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="greeting-image-div">
              <div className="hero-visual-panel">
                <div className="hero-panel-topline">
                  <span className="hero-panel-label">Current stack</span>
                  <span className="hero-panel-copy">
                    React, Node, and mobile-ready product work
                  </span>
                </div>

                <div className="hero-chip-group">
                  {heroTags.map(tag => (
                    <span key={tag} className="hero-chip">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="hero-illustration-shell">
                  {illustration.animated ? (
                    <DisplayLottie animationData={landingPerson} />
                  ) : (
                    <img
                      alt="developer illustration"
                      src={require("../../assets/images/manOnTable.svg")}
                    ></img>
                  )}
                </div>

                <div className="hero-focus-card">
                  <span className="hero-focus-label">Build focus</span>
                  <p className="hero-focus-text">
                    Interfaces with motion, clear structure, and enough backend
                    depth to ship complete products.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </Fade>
  );
}
