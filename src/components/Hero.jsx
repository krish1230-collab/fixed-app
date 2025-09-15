import React from "react";
import "../App.css";

export default function Hero() {
  const startRoadGuru = async () => {
    try {
      // This will call your backend API to start the Python script
      await fetch("http://localhost:5000/start-roadguru", { method: "POST" });
      alert("🚗 Road-Guru started! Check the Python app window.");
    } catch (error) {
      console.error("Error starting Road-Guru:", error);
      alert("❌ Could not start Road-Guru. Make sure backend is running.");
    }
  };

  return (
    <section className="hero">
      <div className="glass-hero glass">
        <div className="hero-top">RoadGuru ✨</div>
        <div className="hero-title">RoadGuru is the start of something new.</div>
        <p className="hero-desc">
          RoadGuru serves as an application for drivers to remain active on the
          roads and notifies them when they dose off, minimizing the risk of
          accidents.
        </p>
        <button className="hero-btn" onClick={startRoadGuru}>
          Get started →
        </button>
      </div>
    </section>
  );
}
