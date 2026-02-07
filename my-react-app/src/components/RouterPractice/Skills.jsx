import React from "react";
import { NavLink, Outlet } from "react-router-dom";


const Skills = () => {
  return (
    <div className="skills-page">
      <h1 className="skills-title">My Skills</h1>
      <p className="skills-subtitle"><br/>
        Technologies and tools I use to build modern web applications
      </p>

      <ul className="skills-list">
        <li>
          <NavLink to="intro" className="skill-link">
            HTML5
          </NavLink>
        </li>
        <li>
          <NavLink to="intro2" className="skill-link">
            CSS3
          </NavLink>
        </li>
        <li>
          <NavLink to="intro3" className="skill-link">
            JavaScript
          </NavLink>
        </li>
        <li>
          <NavLink to="intro4" className="skill-link">
            React
          </NavLink>
        </li>
      </ul>

      {/* Nested Route Content */}
      <div className="skills-content">
        <Outlet />
      </div>
    </div>
  );
};

export default Skills;
