import React from "react";
import PostCard from "./PostCard";

function PostList({ posts, users, comments }) {
  const getUser = (userId) => users.find((u) => u.id === userId);
  const getComments = (postId) =>
    comments.filter((c) => c.postId === postId);

  if (posts.length === 0) {
    return (
      <div className="empty-state">
        <svg
          width="64"
          height="64"
          viewBox="0 0 64 64"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect
            x="12"
            y="8"
            width="40"
            height="48"
            rx="4"
            stroke="#d1d5db"
            strokeWidth="2"
          />
          <path
            d="M20 20H44M20 28H36M20 36H40M20 44H32"
            stroke="#d1d5db"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
        <p>No posts yet. Be the first to share feedback!</p>
      </div>
    );
  }

  return (
    <div className="posts-list">
      {posts.slice(0, 20).map((post) => {
        const user = getUser(post.userId);
        const postComments = getComments(post.id);
        return (
          <PostCard
            key={post.id}
            post={post}
            user={user}
            comments={postComments}
          />
        );
      })}
    </div>
  );
}

export default PostList;
