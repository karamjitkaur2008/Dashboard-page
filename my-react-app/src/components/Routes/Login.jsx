import React from 'react'
import { useContext } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { AuthContext } from '../../../Context/AuthContext'

const Login = () => {
    const {login} = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const from = location.state?.from?.pathname || "/dashboard"
    const handleLogin = () => {
        login();
        navigate(from , {replace: true});
    };
  return (
    <>
    <h2>
        Login Page
    </h2>
    <button onClick={handleLogin}>Login</button>
    </>
    // <div>
    //   Login Page 
    //   <input type='text'/>
    //   <button>Login</button>
    // </div>
  )
}

export default Login
