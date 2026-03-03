import "./Home.css";
import React from "react";
import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <h2>Welcome to Automated Banking System</h2>

      <div className="home-buttons">
        <button onClick={() => navigate("/login")}>
          Login
        </button>

        <button onClick={() => navigate("/register")}>
          Register
        </button>
      </div>
    </div>
  );
}

export default Home;