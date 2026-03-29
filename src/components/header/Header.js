import React, {useContext} from "react";
import Headroom from "react-headroom";
import "./Header.scss";
import ToggleSwitch from "../ToggleSwitch/ToggleSwitch";
import StyleContext from "../../contexts/StyleContext";
import {
  greeting,
  workExperiences,
  skillsSection,
  openSource,
  blogSection,
  talkSection,
  achievementSection,
  resumeSection
} from "../../portfolio";

function Header() {
  const {isDark} = useContext(StyleContext);
  const viewExperience = workExperiences.display;
  const viewOpenSource = openSource.display;
  const viewSkills = skillsSection.display;
  const viewAchievement = achievementSection.display;
  const viewBlog = blogSection.display;
  const viewTalks = talkSection.display;
  const viewResume = resumeSection.display;

  const menuItems = [
    viewSkills && {href: "#skills", label: "Skills"},
    viewExperience && {href: "#experience", label: "Work"},
    viewOpenSource && {href: "#opensource", label: "Open Source"},
    viewAchievement && {href: "#achievements", label: "Wins"},
    viewBlog && {href: "#blogs", label: "Blogs"},
    viewTalks && {href: "#talks", label: "Talks"},
    viewResume && {href: "#resume", label: "Resume"},
    {href: "#contact", label: "Contact"}
  ].filter(Boolean);

  return (
    <Headroom>
      <header className={isDark ? "header header-dark" : "header"}>
        <div className="header-shell">
          <a href="#greeting" className="logo">
            <span className="logo-kicker">Home // 01</span>
            <span className="logo-lockup">
              <span className="grey-color">&lt;</span>
              <span className="logo-name">{greeting.username}</span>
              <span className="grey-color">/&gt;</span>
            </span>
          </a>

          <input className="menu-btn" type="checkbox" id="menu-btn" />
          <label
            className="menu-icon"
            htmlFor="menu-btn"
            aria-label="Toggle navigation"
          >
            <span className="menu-icon-text">Menu</span>
          </label>

          <nav className="header-nav" aria-label="Primary">
            <ul className="menu">
              {menuItems.map(item => (
                <li key={item.href}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
              <li className="theme-toggle-item">
                <span className="theme-toggle-label">Mode</span>
                <ToggleSwitch />
              </li>
            </ul>
          </nav>
        </div>
      </header>
    </Headroom>
  );
}

export default Header;
