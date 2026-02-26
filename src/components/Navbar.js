import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <div style={{ background: "#333", padding: "10px" }}>
      <Link to="/" style={{ color: "white", marginRight: "15px" }}>
        Login
      </Link>
      <Link to="/user" style={{ color: "white", marginRight: "15px" }}>
        User
      </Link>
      <Link to="/admin" style={{ color: "white" }}>
        Admin
      </Link>
    </div>
  );
}

export default Navbar;