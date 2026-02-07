import React from "react";
import { useNavigate } from "react-router-dom";

import "./Theme.css"

const Notification = () => {
  const navigate = useNavigate();

  return (
    <div className="notification-container">
      <h3 className="notification-title">Notifications</h3>

      <div className="notification-list">
        <button
          className="notification-btn"
          onClick={() => navigate("/profile")}
        >
          🔔 Profile Updated
        </button>

        <button
          className="notification-btn"
          onClick={() => navigate("/projects")}
        >
          📁 New Project Added
        </button>

        <button
          className="notification-btn"
          onClick={() => navigate("/settings")}
        >
          🔐 Password Changed
        </button>
      </div>
    </div>
  );
};

export default Notification;
