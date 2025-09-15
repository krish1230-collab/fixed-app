import React from "react";
import { useNavigate } from "react-router-dom";
import "../App.css";

export default function Navbar() {
  const navigate = useNavigate();
  return (
    <header className="navbar glass">
      <div className="logo">RoadGuru</div>
      <nav className="nav-links">
        <a href="#features">Features</a>
        <a href="#discover">Discover</a>
        <a href="#contact">Contact</a>
      </nav>
      <div>
        <button className="nav-btn" onClick={() => navigate("/chatbot")}>
          Get Started
        </button>
      </div>
    </header>
  );
}
