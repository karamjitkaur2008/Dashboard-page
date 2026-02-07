import { NavLink } from "react-router-dom";
import "./Sidebar.css";

const Sidebar = () => {
  return (
    <div className="sidebar">
      <h2 className="sidebar-logo">Dashboard</h2>

      <NavLink to="/home" end className="sidebar-link">
        🏠 Home
      </NavLink>

      <NavLink to="/home/profile" className="sidebar-link">
        👤 Profile
      </NavLink>

      <NavLink to="/home/projects" className="sidebar-link">
        📁 Projects
      </NavLink>

      <NavLink to="/home/notifications" className="sidebar-link">
        🔔 Notifications
      </NavLink>

      <NavLink to="/home/settings" className="sidebar-link">
        ⚙️ Settings
      </NavLink>
    </div>
  );
};

export default Sidebar;
