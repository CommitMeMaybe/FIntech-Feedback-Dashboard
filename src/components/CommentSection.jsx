import React from "react";

function CommentSection({ comments }) {
  if (!comments || comments.length === 0) {
    return (
      <div className="comments-section">
        <div className="comments-header">
          <svg
            width="16"
            height="16"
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
          <span>Comments</span>
        </div>
        <p className="no-comments">No comments yet. Be the first!</p>
      </div>
    );
  }

  return (
    <div className="comments-section">
      <div className="comments-header">
        <svg
          width="16"
          height="16"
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
        <span>
          {comments.length} {comments.length === 1 ? "Comment" : "Comments"}
        </span>
      </div>
      <div className="comments-list">
        {comments.slice(0, 2).map((comment) => (
          <div className="comment" key={comment.id}>
            <div className="comment-header">
              <div className="comment-avatar">
                {comment.email?.[0]?.toUpperCase() || "U"}
              </div>
              <span className="comment-author">{comment.email}</span>
            </div>
            <p className="comment-body">{comment.body}</p>
          </div>
        ))}
      </div>
      {comments.length > 2 && (
        <button className="read-more-comments">
          View all {comments.length} comments
        </button>
      )}
    </div>
  );
}

export default CommentSection;
