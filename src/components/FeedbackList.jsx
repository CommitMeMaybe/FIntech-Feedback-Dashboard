import React from "react";
import FeedbackCard from "./FeedbackCard";
import { Download } from "lucide-react";

const FeedbackList = ({ posts, users, comments }) => {
  return (
    <div className="feedback-list-container">
      <div className="feedback-list-header">
        <div className="header-left">
          <h2>All Feedback</h2>
        </div>
        <div className="header-right">
          <span className="item-count">{posts.length} items</span>
          <button className="export-btn">
            <Download size={16} />
            <span>Export</span>
          </button>
        </div>
      </div>
      
      <div className="feedback-list">
        {posts.map((post) => {
          const user = users.find((u) => u.id === post.userId) || { name: "Anonymous", username: "anon" };
          const postComments = comments.filter((c) => c.postId === post.id);
          
          return (
            <FeedbackCard 
              key={post.id} 
              post={post} 
              user={user} 
              comments={postComments} 
            />
          );
        })}
      </div>
    </div>
  );
};

export default FeedbackList;
