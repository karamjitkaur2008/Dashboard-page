import React from "react";
import { Navigate, Outlet, useLocation  } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../../../Context/AuthContext";

const ProtectedRoute = () => {
    const { user } = useContext(AuthContext)
    const location = useLocation();
    if (!user) {
        return <Navigate to="/login" replace state = {{ from:location}} />
    }
    return <Outlet/>
//   return isAuthenticated ? <Outlet /> : <Navigate to="/login" replace />;
};

export default ProtectedRoute;
