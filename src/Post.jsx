import React, { useEffect, useState } from "react";
import "./App.css";

function Post() {
  const [posts, setPosts] = useState([]);
  const [users, setUsers] = useState([]);
  const [comments, setComments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch("https://jsonplaceholder.typicode.com/posts").then((r) => r.json()),
      fetch("https://jsonplaceholder.typicode.com/users").then((r) => r.json()),
      fetch("https://jsonplaceholder.typicode.com/comments").then((r) =>
        r.json(),
      ),
    ]).then(([postsData, usersData, commentsData]) => {
      setPosts(postsData);
      setUsers(usersData);
      setComments(commentsData);
      setLoading(false);
    });
  }, []);

  const getUser = (userId) => users.find((u) => u.id === userId);
  const getComments = (postId) => comments.filter((c) => c.postId === postId);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="posts-container">
      <h1 className="app-title">Fintech Feedback Board</h1>
      <div className="posts-list">
        {posts.slice(0, 20).map((post) => {
          const user = getUser(post.userId);
          const postComments = getComments(post.id);
          return (
            <div className="post-card" key={post.id}>
              <div className="post-header">
                <div className="user-avatar">{user?.name?.[0] || "U"}</div>
                <div className="user-info">
                  <div className="user-name">
                    {user?.name || "Unknown User"}
                  </div>
                  <div className="user-handle">
                    @{user?.username?.toLowerCase() || "user"}
                  </div>
                </div>
              </div>
              <div className="post-title">{post.title}</div>
              <div className="post-body">{post.body}</div>
              <div className="comments-section">
                <div className="comments-title">Comments</div>
                {postComments.length === 0 ? (
                  <div className="no-comments">No comments yet.</div>
                ) : (
                  postComments.slice(0, 2).map((comment) => (
                    <div className="comment" key={comment.id}>
                      <div className="comment-user">{comment.email}</div>
                      <div className="comment-body">{comment.body}</div>
                    </div>
                  ))
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default Post;
