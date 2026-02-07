//

import { NavLink, Outlet } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <>
      <nav className="navbar">
        <h2 className="logo">Personal Portfolio</h2>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/about">About</NavLink>
          <NavLink to="/skills">Skills</NavLink>
          <NavLink to="/Projects">Project</NavLink>
          <NavLink to="/contact">Contact</NavLink>
        </div>
      </nav>
      <Outlet />
    </>
  );
};

export default Navbar;
