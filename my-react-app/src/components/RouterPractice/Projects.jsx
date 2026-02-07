import React from "react";
import { NavLink, Outlet } from "react-router-dom";


const Projects = () => {
  return (
    <div className="projects-page">
      <h1 className="projects-title">My Projects</h1>
      <p className="projects-subtitle">
        Here are some projects I have developed
      </p>

      <ul className="projects-list">
        <li>
          <NavLink to="calculator" className="project-link">
            Calculator (JavaScript)
          </NavLink>
        </li>

        <li>
          <NavLink to="puzzle" className="project-link">
            Puzzle Game (React)
          </NavLink>
        </li>
      </ul>

      {/* Nested Route Output */}
      <div className="project-details">
        <Outlet />
      </div>
    </div>
  );
};

export default Projects;
