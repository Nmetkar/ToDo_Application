import React from "react";

const Home = () => {
  return (
    <div className="container d-flex flex-column align-items-center justify-content-center" style={{ minHeight: "40vh" }}>
      <h1 className="text-success fw-bold text-center mb-3">
        To-Do Application
      </h1>
      <p className="text-muted text-center">
        Manage your tasks efficiently. Add, track, and complete your todos with ease.
      </p>
    </div>
  );
};

export default Home;
