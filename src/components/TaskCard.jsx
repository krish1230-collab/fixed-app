import React from "react";
import "../App.css";

export default function TaskCard({ title, description, date, badge }) {
  return (
    <article className="task-card">
      <div className="task-card-inner">
        {badge && <div className={`task-badge ${badge.toLowerCase()}`}>{badge}</div>}
        <div className="task-title">{title}</div>
        <div className="task-desc">{description}</div>
        {date && <div className="task-meta">{date}</div>}
      </div>
    </article>
  );
}
