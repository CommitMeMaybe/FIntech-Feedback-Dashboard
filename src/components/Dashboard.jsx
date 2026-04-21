import React from "react";
import StatsSection from "./StatsSection";
import FeedbackList from "./FeedbackList";

const Dashboard = ({ posts, users, comments }) => {
  return (
    <div className="dashboard-container">
      <div className="tab-container">
        <button className="tab-item active">All Feedback</button>
        <button className="tab-item">Analytics</button>
        <button className="tab-item">Settings</button>
      </div>

      <div className="dashboard-main">
        <StatsSection totalCount={posts.length} />
        <FeedbackList posts={posts} users={users} comments={comments} />
      </div>
    </div>
  );
};

export default Dashboard;
