import { useState } from "react";
import {  Outlet } from "react-router-dom";


const Profile = () => {
  const [darkTheme, setDarkTheme] = useState(false);
  const [message, setMessage] = useState("");

  // Handlers
  const handleThemeToggle = () => {
    setDarkTheme(prev => !prev);
  };

  const handleChangePassword = () => {
    setMessage("Change Password action performed!");
  };
const handleGmailOpen = () => {
  window.open(
    "https://mail.google.com/mail/?view=cm&fs=1&to=karambbhullar@gmail.com",
    "_blank"
  );
};


  // Theme styles
  const themeStyles = {
    backgroundColor: darkTheme ? "#222" : "#f5f5f5",
    color: darkTheme ? "#f5f5f5" : "#222",
    minHeight: "100vh",
    padding: "20px",
    transition: "all 0.3s ease",
  };

  return (
    <div style={themeStyles}>
      <h2>My Profile</h2>

      {/* NAVIGATION */}
      <nav style={{ marginBottom: "15px" }}>
        {/* <NavLink
          to="info"
          style={({ isActive }) => ({
            marginRight: "15px",
            color: isActive ? "blue" : darkTheme ? "#f5f5f5" : "#222",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Profile Info
        </NavLink> */}

        {/* <NavLink
          to="skills"
          style={({ isActive }) => ({
            marginRight: "15px",
            color: isActive ? "blue" : darkTheme ? "#f5f5f5" : "#222",
            fontWeight: isActive ? "bold" : "normal",
          })}
        >
          Skills
        </NavLink> */}

        {/* BUTTONS */}
        {/* <button
          onClick={handleChangePassword}
          style={{
            marginRight: "10px",
            padding: "5px 10px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#28a745",
            color: "white",
            cursor: "pointer",
          }}
        >
          Change Password
        </button> */}

        {/* <button
          onClick={handleThemeToggle}
          style={{
            marginRight: "10px",
            padding: "5px 10px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: darkTheme ? "#555" : "#007bff",
            color: "white",
            cursor: "pointer",
          }}
        >
          {darkTheme ? "Light Mode" : "Dark Mode"}
        </button> */}

        {/* <button
          onClick={handleOpenGmail}
          style={{
            padding: "5px 10px",
            borderRadius: "5px",
            border: "none",
            backgroundColor: "#db4437",
            color: "white",
            cursor: "pointer",
          }}
        >
          Email Me
        </button> */}
      </nav>

      <hr />

      {/* PROFILE DETAILS */}
      <p><b>Name:</b> Karamjit Kaur</p>
      <p><b>Email:</b> karambbhullar@gmail.com</p>
      <p><b>Role:</b> Frontend Developer</p>
      <p><b>Skills:</b> React, JavaScript, CSS</p>

      {/* SHOW ACTION MESSAGE */}
      {message && (
        <p style={{ color: "green", marginTop: "10px" }}>{message}</p>
      )}

      {/* NESTED ROUTES */}
      <Outlet />
    </div>
  );
};

export default Profile;

