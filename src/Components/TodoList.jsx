import React from "react";

const TodoList = ({ tasks }) => {
  return (
    <div className="row">
      {tasks.length === 0 ? (
        <p className="text-center text-muted">No tasks available</p>
      ) : (
        tasks.map((task, index) => (
          <div className="col-md-4 mb-3" key={index}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="card-title">{task}</h5>
              </div>
            </div>
          </div>
        ))
      )}
    </div>
  );
};

export default TodoList;
