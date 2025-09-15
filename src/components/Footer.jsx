import React from "react";
import "../App.css";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p>© {new Date().getFullYear()} RoadGuru. All rights reserved.</p>
        <p>Made with ❤️ by Krish</p>
      </div>
    </footer>
  );
}
