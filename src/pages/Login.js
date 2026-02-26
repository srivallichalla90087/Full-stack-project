import React, { useState } from "react";
import { loginUser } from "../utils/Auth";
import { useNavigate } from "react-router-dom";

function Login() {
  const [role, setRole] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = () => {
    const result = loginUser(username, password);

    if (result && result.role === role) {
      navigate(`/${role}`);
    } else {
      alert("Invalid Credentials for selected role");
    }
  };

  return (
    <div className="login-container">
      <h1>🚀 Certification Tracker</h1>

      <div className="role-buttons">
        <button onClick={() => setRole("admin")}>Login as Admin</button>
        <button onClick={() => setRole("user")}>Login as User</button>
      </div>

      {role && (
        <div className="login-box">
          <input
            type="text"
            placeholder="Enter Username"
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="password"
            placeholder="Enter Password"
            onChange={(e) => setPassword(e.target.value)}
          />

          <button onClick={handleLogin}>Login</button>
        </div>
      )}
    </div>
  );
}

export default Login;