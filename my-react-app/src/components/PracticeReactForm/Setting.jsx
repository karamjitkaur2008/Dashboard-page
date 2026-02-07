import { useNavigate } from "react-router-dom";

import "./Theme.css"

const Setting = () => {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("isAuth");
    navigate("/login");
  };

  return (
    <div className="setting-page">
      <h2>Settings</h2><br/>

      <div className="setting-buttons">
        <button>Change Password</button><br/><br/>
        <button>Theme Mode</button><br/><br/>
        <button onClick={logout}>Logout</button><br/><br/>
      </div>
    </div>
  );
};

export default Setting;
