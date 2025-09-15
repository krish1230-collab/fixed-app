import React from "react";
import "../App.css";

export default function Features() {
  return (
    <section className="features" id="features">
      <div className="features-inner">
        <h2>Core Features</h2>
        <p className="features-sub">
          Be with us on the path of development of RoadGuru — the multimodel platform
          which makes the future of road safety brighter.
        </p>

        <div className="feature-grid">
          <div className="feature-card">
            <h3>AI-Powered</h3>
            <p>Let AI handle the drivers activness on the road .</p>
          </div>

          <div className="feature-card">
            <h3>Safer roads</h3>
            <p>reductions in accidents caused by reckless drivers .</p>
          </div>

          <div className="feature-card">
            <h3>Secure</h3>
            <p>Encrypted storage and careful request handling keep your data private.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
