import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Auth.css";

const Login = () => {
  const [data, setData] = useState({
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  // handle input change
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  // handle form submit
  const handleSubmit = (e) => {
    e.preventDefault();
    const err = {};

    if (!data.email) err.email = "Email is required";
    if (!data.password) err.password = "Password is required";

    setErrors(err);

    // if no errors → login success
    if (Object.keys(err).length === 0) {
      console.log("Login successful");

      // ✅ STORE AUTH STATE
      localStorage.setItem("isAuth", "true");
      localStorage.setItem("userEmail", data.email);

      // ✅ REDIRECT TO HOME
      navigate("/home");
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={data.email}
          onChange={handleChange}
        />
        {errors.email && <p className="error">{errors.email}</p>}

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={data.password}
          onChange={handleChange}
        />
        {errors.password && <p className="error">{errors.password}</p>}

        <button type="submit">Login</button>
      </form>

      <p className="switch">
        Don’t have an account?
        <span onClick={() => navigate("/signup")}> Signup</span>
      </p>
    </div>
  );
};

export default Login;
