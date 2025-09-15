import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Features from "./components/Features.jsx";
import SmoothSlider from "./components/SmoothSlider.jsx";
import TaskCard from "./components/TaskCard.jsx";
import Footer from "./components/Footer.jsx";
import "./App.css";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Navbar />
              <main>
                <Hero />
                <SmoothSlider />
                <Features />
                <section className="card-section" id="discover">
                  <h2 className="section-title">Discover More</h2>
                  <div className="task-card-container">
                    <TaskCard
                      title="⚡ Fast Scheduling"
                      description="Auto-manage your calendar with AI."
                      date="Today"
                      badge="New"
                    />
                    <TaskCard
                      title="🤖 Road-Guru Assistant"
                      description="Driver monitoring + AI helper."
                      date="Now"
                      badge="Updated"
                    />
                  </div>

                  <div className="stack-wrapper" aria-hidden>
                    <div className="stack-label">Announcements</div>
                    <div className="task-stack">
                      <div className="task-layer back" />
                      <div className="task-layer mid" />
                      <div className="task-layer front">
                        <div className="stack-content">
                          <div className="stack-left">
                            <span className="stack-badge">New</span>
                          </div>
                          <div className="stack-main">
                            <div className="stack-title">
                              Road-Guru integrated 🚗
                            </div>
                            <div className="stack-sub">Today</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>
              </main>
              <Footer />
            </>
          }
        />
      </Routes>
    </Router>
  );
}
