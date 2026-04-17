import React, { useEffect, useState } from "react";
import Dashboard from "./components/Dashboard";
import "./App.css";

function App() {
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

  return (
    <Dashboard
      posts={posts}
      users={users}
      comments={comments}
      loading={loading}
    />
  );
}

export default App;
