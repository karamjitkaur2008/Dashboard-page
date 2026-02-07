import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [data, setData] = useState({
    name: "",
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

    if (!data.name) err.name = "Name is required";
    if (!data.email) err.email = "Email is required";
    if (!data.password) err.password = "Password is required";

    setErrors(err);

    // if no errors → signup success
    if (Object.keys(err).length === 0) {
      // ✅ Save signup data (dummy)
      localStorage.setItem("signupUser", JSON.stringify(data));

      // ✅ Move to login page
      navigate("/login");
    }
  };

  return (
    <div className="auth-card">
      <h2>Signup</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Full Name"
          value={data.name}
          onChange={handleChange}
        />
        {errors.name && <p className="error">{errors.name}</p>}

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
        

        <button type="submit">Signup</button>
      </form>

      <p className="switch">
        Already have an account?
        <span onClick={() => navigate("/login")}> Login</span>
      </p>
    </div>
  );
};

export default SignUp;
