import { Link, Outlet } from "react-router-dom";

import "./Theme.css"

const projects = [
  { id: 1, name: "Calculator App" },
  { id: 2, name: "Puzzle Game" },
];

const Projects = () => {
  return (
    <div className="projects-container">
      <h2 className="projects-title">Projects</h2>

      <div className="projects-list">
        {projects.map((p) => (
          <p key={p.id} className="project-item">
            <Link to={`${p.id}`} className="project-link">
              {p.name}
            </Link>
          </p>
        ))}
      </div>

      <Outlet />
    </div>
  );
};

export default Projects;
