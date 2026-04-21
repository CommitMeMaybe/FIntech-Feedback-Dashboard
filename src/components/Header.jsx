import React from "react";
import { Search, Bell } from "lucide-react";

const Header = ({ users }) => {
  return (
    <header className="header">
      <div className="header-search-container">
        <div className="search-bar">
          <Search size={16} className="search-icon" />
          <input type="text" placeholder="Search feedback..." className="search-input" />
        </div>
      </div>
      
      <div className="header-actions">
        <div className="notification-btn">
          <Bell size={20} />
          <span className="dot"></span>
        </div>
        
        <div className="profile-gradient">
          <img 
            src={`https://api.dicebear.com/7.x/avataaars/svg?seed=Admin`} 
            alt="Profile icon" 
            className="profile-avatar"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
