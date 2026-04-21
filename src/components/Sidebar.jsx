import React from "react";
import { 
  Home, 
  BarChart3, 
  Settings, 
  MessageSquare, 
  LayoutDashboard,
  Bell,
  LogOut,
  Layers
} from "lucide-react";

const Sidebar = () => {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo-container">
        <div className="sidebar-logo">F</div>
      </div>
      
      <nav className="sidebar-nav">
        <button className="nav-item active">
          <LayoutDashboard size={20} />
        </button>
        <button className="nav-item">
          <MessageSquare size={20} />
        </button>
        <button className="nav-item">
          <BarChart3 size={20} />
        </button>
        <button className="nav-item">
          <Layers size={20} />
        </button>
        <button className="nav-item">
          <Settings size={20} />
        </button>
      </nav>

      <div className="sidebar-footer">
        <button className="nav-item">
          <LogOut size={20} />
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
