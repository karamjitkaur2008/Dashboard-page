// // import { Routes, Route } from "react-router-dom";
// // import Login from "./Login"
// // import Signup from "./SignUp";
// // import Home from "./Home";

// // const Pages = () => {
// //   return (
// //     <Routes>
// //       <Route path="/" element={<Login />} />
// //       <Route path="/login" element={<Login />} />
// //       <Route path="/signup" element={<Signup />} />
// //       <Route path="/home" element={<Home />} />
// //     </Routes>
// //   );
// // };

// // export default Pages;

// // import { Routes, Route } from "react-router-dom";
// // import Login from "./Login";
// // import Signup from "./Signup";
// // import Home from "./Home";
// // import ProtectedRoute from "./ProtectedRoute";

// // const Pages = () => {
// //   return (
// //     <Routes>
// //       <Route path="/login" element={<Login />} />
// //       <Route path="/signup" element={<Signup />} />

// //       {/* 🔒 PROTECTED HOME ROUTE */}
// //       <Route
// //         path="/home"
// //         element={
// //           <ProtectedRoute>
// //             <Home />
// //           </ProtectedRoute>
// //         }
// //       />
// //     </Routes>
// //   );
// // };

// // export default Pages;

// import { Routes, Route } from "react-router-dom";
// import Login from "./Login";
// import Signup from "./Signup";
// import Home from "./Home";
// import ProtectedRoute from "./ProtectedRoute";

// // dummy components (replace with real ones)
// const Profile = () => <h2>Profile Page</h2>;
// const Projects = () => <h2>Projects Page</h2>;
// const Settings = () => <h2>Settings Page</h2>;

// const Pages = () => {
//   return (
//     <Routes>
//       <Route path="/login" element={<Login />} />
//       <Route path="/signup" element={<Signup />} />

//       {/* 🔒 PROTECTED DASHBOARD */}
//       <Route
//         path="/home"
//         element={
//           <ProtectedRoute>
//             <Home />
//           </ProtectedRoute>
//         }
//       >
//         {/* 🔹 NESTED ROUTES */}
//         <Route path="profile" element={<Profile />} />
//         <Route path="projects" element={<Projects />} />
//         <Route path="settings" element={<Settings />} />
//       </Route>
//     </Routes>
//   );
// };

// export default Pages;

import { Routes, Route, Outlet } from "react-router-dom";
import Login from "./Login";
import Signup from "./Signup";
import Home from "./Home";
import DashboardHome from "./DashboardHome";
import Notifications from "./Notification";
import Projects from "./Projects";
import Setting from "./Setting";
import ProtectedRoute from "./ProtectedRoute";
import PasswordChanged from "./PasswordChanged";
import ProfileUpdated from "./ProfileUpdated"
import NewProject from "./NewProject"

const Profile = () => {
  return (
    <div>
      <h2>My Profile</h2>
      <p><b>Name:</b> Karamjit Kaur</p>
      <p><b>Email:</b> karambbhullar@gmail.com</p>
      <p><b>Role:</b> Frontend Developer</p>
      <p><b>Skills:</b> HTML, CSS, JavaScript, React</p>
      <Outlet />
    </div>
  );
};

const Pages = () => {
  return (
    <Routes>
      {/* 🔓 PUBLIC */}
      <Route path="/" element={<Login />} />
      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} />

      {/* 🔐 PROTECTED */}
      <Route
        path="/home"
        element={
          <ProtectedRoute>
            <Home />
          </ProtectedRoute>
        }
      >
        <Route index element={<DashboardHome />} />
        <Route path="profile" element={<Profile />} />
        <Route path="projects" element={<Projects />} />

        {/* ✅ SINGLE notifications route */}
        <Route path="notifications" element={<Notifications />}>
          <Route path="profile-updated" element={<ProfileUpdated />} />
          <Route path="new-project" element={<NewProject />} />
          <Route path="password-changed" element={<PasswordChanged />} />
        </Route>

        <Route path="settings" element={<Setting />} />
      </Route>
    </Routes>
  );
};

export default Pages;
