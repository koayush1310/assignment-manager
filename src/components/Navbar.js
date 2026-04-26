import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar({ title }) {
  const navigate = useNavigate();

  return (
    <div className="navbar">
      <h2>{title}</h2>

      <button onClick={() => navigate("/")}>
        Home
      </button>
    </div>
  );
}

export default Navbar;