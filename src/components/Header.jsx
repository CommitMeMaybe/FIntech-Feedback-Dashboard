import React from "react";
import UserAvatar from "./UserAvatar";

function Header({ stats }) {
  return (
    <header className="header">
      <div className="header-content">
        <div className="header-left">
          <div className="logo">
            <svg
              width="32"
              height="32"
              viewBox="0 0 32 32"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <rect width="32" height="32" rx="8" fill="#6366f1" />
              <path
                d="M10 12H22M10 16H18M10 20H20"
                stroke="white"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <div className="header-title-group">
            <h1 className="header-title">Fintech Feedback Board</h1>
            <p className="header-subtitle">
              Share your ideas and feedback with the team
            </p>
          </div>
        </div>
        <div className="header-stats">
          <div className="stat-item">
            <span className="stat-value">{stats?.posts || 0}</span>
            <span className="stat-label">Posts</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats?.users || 0}</span>
            <span className="stat-label">Contributors</span>
          </div>
          <div className="stat-item">
            <span className="stat-value">{stats?.comments || 0}</span>
            <span className="stat-label">Comments</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
