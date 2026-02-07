

// import { Navigate, useLocation } from "react-router-dom";

// const ProtectedRoute = ({ children }) => {
//   const isAuth = localStorage.getItem("isAuth");
//   const location = useLocation();

//   if (!isAuth) {
//     return (
//       <Navigate
//         to="/login"
//         state={{ from: location.pathname }}
//         replace
//       />
//     );
//   }

//   return children;
// };

// export default ProtectedRoute;

import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  const isAuth = localStorage.getItem("isAuth");
  return isAuth ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;




