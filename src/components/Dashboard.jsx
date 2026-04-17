import React from "react";
import Header from "./Header";
import PostList from "./PostList";

function Dashboard({ posts, users, comments, loading }) {
  const stats = {
    posts: posts.length,
    users: users.length,
    comments: comments.length,
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading feedback...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard">
      <Header stats={stats} />
      <main className="main-content">
        <PostList posts={posts} users={users} comments={comments} />
      </main>
    </div>
  );
}

export default Dashboard;
