import React from "react";
import { 
  MessageSquare, 
  Clock, 
  RefreshCcw, 
  CheckCircle2 
} from "lucide-react";

const StatCard = ({ title, value, change, icon: Icon, bgColor, iconColor }) => (
  <div className="stats-card">
    <div className="stats-card-header">
      <div className={`stats-icon-wrapper`} style={{ backgroundColor: bgColor }}>
        <Icon size={20} color={iconColor} />
      </div>
    </div>
    <div className="stats-card-body">
      <p className="stats-card-label">{title}</p>
      <h3 className="stats-card-value">{value}</h3>
      <p className={`stats-card-change ${change.startsWith('↑') ? 'positive' : 'negative'}`}>
        {change}
      </p>
    </div>
  </div>
);

const StatsSection = ({ totalCount }) => {
  return (
    <section className="stats-grid">
      <StatCard 
        title="Total Feedback" 
        value={totalCount} 
        change="↑ 12% from last week" 
        icon={MessageSquare}
        bgColor="#f1f5f9"
        iconColor="#4a5565"
      />
      <StatCard 
        title="Pending" 
        value="12" 
        change="3 new today" 
        icon={Clock}
        bgColor="#ffedd4"
        iconColor="#ca3500"
      />
      <StatCard 
        title="In Progress" 
        value="8" 
        change="↓ 5% decrease" 
        icon={RefreshCcw}
        bgColor="#dbeafe"
        iconColor="#1447e6"
      />
      <StatCard 
        title="Resolved" 
        value="45" 
        change="↑ 18% increase" 
        icon={CheckCircle2}
        bgColor="#dcfce7"
        iconColor="#008236"
      />
    </section>
  );
};

export default StatsSection;
