import React from "react";
import Sidebar from "./Sidebar";
import Header from "./Header";

const Layout = ({ children, users, comments }) => {
  return (
    <div className="layout-root">
      <Sidebar />
      <div className="main-viewport">
        <Header users={users} />
        <main className="content-area">
          {children}
        </main>
      </div>
    </div>
  );
};

export default Layout;
