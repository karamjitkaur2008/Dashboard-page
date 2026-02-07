import React from "react";
import { useNavigate, Outlet } from "react-router-dom";
import Sidebar from "./Sidebar";      
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.removeItem("isAuth");
    localStorage.removeItem("userEmail");
    navigate("/login");
  };

  return (
    <div className="dashboard">
      {/* NAVBAR */}
      <nav className="navbar">
        <h2>MyDashboard</h2>
        <button onClick={logoutHandler}>Logout</button>
      </nav>

      {/* BODY */}
      <div className="body">
        {/* ✅ SIDEBAR */}
        <Sidebar />

        {/* MAIN CONTENT */}
        <div className="content">
          <h1>Welcome, Karamjit 👋</h1>
          <p>You are logged in successfully</p>

          {/* <div className="card-container">
            <div className="card" onClick={() => navigate("profile")}>
              👤 Profile
            </div>

            <div className="card" onClick={() => navigate("projects")}>
              📁 Projects
            </div>

            <div className="card" onClick={() => navigate("settings")}>
              ⚙ Settings
            </div>
          </div> */}

          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default Home;


// import { Link, Outlet } from "react-router-dom";

// const Home = () => {
//   return (
//     <div>
//       <h2>Dashboard Home</h2>

//       {/* Navigation */}
//       <nav>
//         <Link to="">Overview</Link> |{" "}
//         <Link to="profile">Profile</Link> |{" "}
//         <Link to="projects">Projects</Link> |{" "}
//         <Link to="notifications">Notifications</Link> |{" "}
//         <Link to="settings">Settings</Link>
//       </nav>

//       <hr />

//       {/* THIS IS REQUIRED */}
//       <Outlet />
//     </div>
//   );
// };

// export default Home;






