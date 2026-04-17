import React from "react";
import UserAvatar from "./UserAvatar";
import CommentSection from "./CommentSection";

function PostCard({ post, user, comments }) {
  const categoryColors = {
    bug: { bg: "#fef2f2", text: "#dc2626", border: "#fecaca" },
    feature: { bg: "#eff6ff", text: "#2563eb", border: "#bfdbfe" },
    improvement: { bg: "#f0fdf4", text: "#16a34a", border: "#bbf7d0" },
    question: { bg: "#fefce8", text: "#ca8a04", border: "#fef08a" },
  };

  const categories = ["bug", "feature", "improvement", "question"];
  const categoryIndex =
    (post.id - 1) % categories.length;
  const category = categories[categoryIndex];
  const colors = categoryColors[category];

  return (
    <article className="post-card">
      <div className="post-card-header">
        <div className="post-meta">
          <UserAvatar name={user?.name} size={40} />
          <div className="user-info">
            <span className="user-name">{user?.name || "Unknown User"}</span>
            <span className="user-handle">
              @{user?.username?.toLowerCase() || "user"}
            </span>
          </div>
        </div>
        <span
          className="category-badge"
          style={{
            backgroundColor: colors.bg,
            color: colors.text,
            borderColor: colors.border,
          }}
        >
          {category.charAt(0).toUpperCase() + category.slice(1)}
        </span>
      </div>

      <h2 className="post-title">{post.title}</h2>

      <p className="post-body">
        {post.body.length > 180 ? post.body.slice(0, 180) + "..." : post.body}
      </p>

      {post.body.length > 180 && (
        <button className="read-more-btn">Read more</button>
      )}

      <div className="post-footer">
        <div className="post-stats">
          <span className="stat">
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 4C2 2.89543 2.89543 2 4 2H12C13.1046 2 14 2.89543 14 4V10C14 11.1046 13.1046 12 12 12H6L2 14V4Z"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            {comments.length}
          </span>
        </div>
      </div>

      <CommentSection comments={comments} postId={post.id} />
    </article>
  );
}

export default PostCard;
