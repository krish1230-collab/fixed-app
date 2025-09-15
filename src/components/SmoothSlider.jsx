import React from "react";
import "../App.css";

export default function SmoothSlider() {
  return (
    <div className="slider-area">
      <div className="slider-container glass">
        <div className="slider-track" aria-hidden>
          <div className="slider-content">
            <span>⚡ Automate</span>
            <span>💬 Chat with AI</span>
            <span>📈 road safety</span>
            <span>⏰ safer roads</span>
            <span>📱 saving lifes</span>
            <span>🚀 state class AI models</span>
          </div>
          <div className="slider-content">
            <span>⚡ Automate</span>
            <span>💬 Chat with AI</span>
            <span>📈 road safety</span>
            <span>⏰ safer roads</span>
            <span>📱 saving life</span>
            <span>🚀 state class ai models</span>
          </div>
        </div>
      </div>
    </div>
  );
}
