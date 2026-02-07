// // import React from "react";
// // import { useParams } from "react-router-dom";
// import users from "../DynamicData/Users";

// // const Profile = () => {
// //   const { username } = useParams();

// //   const user = users.find((u) => u.username === username);

// //   if (!user) {
// //     return <h2>User not found</h2>;
// //   }

// //   return (
// //     <div className="page">
// //       <h1>{user.name}</h1>
// //       <p>Username: {user.username}</p>
// //       <p>Role: {user.role}</p>
// //     </div>
// //   );
// // };

// // export default Profile;

// import React from "react";
// import { useParams } from "react-router-dom";
// import users from "../DynamicData/Users";
// import NotFound from "./NotFound";

// const Profile = () => {
//   const { username } = useParams();

//   const user = users.find(
//     (u) => u.username.toLowerCase() === username.toLowerCase()
//   );

//   if (!user) {
//     return <NotFound />;
//   }

//   return (
//     <div className="page">
//       <h1>{user.name}</h1>
//       <p>Username: {user.username}</p>
//       <p>Role: {user.role}</p>
//     </div>
//   );
// };

// export default Profile;


import { useParams, NavLink, Outlet, useNavigate } from "react-router-dom";
import users from "../DynamicData/Users";
import { FaMapMarkerAlt } from "react-icons/fa";

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate(); // ✅ useNavigate added

  const user = users.find(
    (u) => u.username.toLowerCase() === username.toLowerCase()
  );

  // ✅ Redirect if user not found
  if (!user) {
    setTimeout(() => {
      navigate("/"); // redirect to home
    }, 2000);

    return <h2>User not found. Redirecting...</h2>;
  }

  return (
    <>
      {/* Embedded CSS */}
      <style>{`
        .profile-container {
          max-width: 800px;
          margin: 30px auto;
          padding: 20px;
          background: #ffffff;
          border-radius: 12px;
          box-shadow: 0 10px 25px rgba(0, 0, 0, 0.08);
          font-family: Arial, sans-serif;
        }

        .profile-header {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .profile-image {
          width: 100px;
          height: 100px;
          border-radius: 50%;
          object-fit: cover;
          border: 3px solid #38bdf8;
        }

        .role {
          color: #475569;
          font-weight: 500;
          margin-top: 4px;
        }

        .location {
          color: #64748b;
          display: flex;
          align-items: center;
          gap: 6px;
          margin-top: 4px;
          font-size: 14px;
        }

        .profile-nav {
          margin-top: 20px;
          display: flex;
          gap: 20px;
        }

        .profile-nav a {
          text-decoration: none;
          color: #0f172a;
          font-weight: 500;
        }

        .profile-nav a.active {
          color: #38bdf8;
          border-bottom: 2px solid #38bdf8;
        }

        .back-btn {
          margin-top: 15px;
          padding: 8px 16px;
          border: none;
          background: #38bdf8;
          color: white;
          border-radius: 6px;
          cursor: pointer;
        }
      `}</style>

      <div className="profile-container">
        {/* Back Button */}
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Go Back
        </button>

        {/* Profile Header */}
        <div className="profile-header">
          <img src="/profile.png" alt="Profile" className="profile-image" />

          <div>
            <h1>{user.name}</h1>
            <p className="role">{user.role}</p>
            <p className="location">
              <FaMapMarkerAlt /> India
            </p>
          </div>
        </div>

        {/* Nested Navigation */}
        <nav className="profile-nav">
          <NavLink to="about">About</NavLink>
          <NavLink to="skills">Skills</NavLink>
        </nav>

        <hr />

        {/* Nested Route Content */}
        <Outlet />
      </div>
    </>
  );
};

export default Profile;
