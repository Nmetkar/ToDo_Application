import React, { useContext, useState } from "react";
import { TodoContext } from "../Context/TodoContext";

const ToDoList = () => {
  const { state, dispatch } = useContext(TodoContext);
  const [search, setSearch] = useState("");

  //Filter
  const filteredTodos = state.todos.filter(
    (todo) =>{
      todo.name.toLowerCase().includes(search.toLowerCase()) ||
      todo.description.toLowerCase().id(search.toLowerCase())
    
      if (filter === "completed") return matchesSearch && todo.isComplete;
      if (filter === "incompleted") return matchesSearch && !todo.isComplete;
      return matchesSearch;
      }
    );

  // ✅ Pagination state
  const [currentPage, setCurrentPage] = useState(1);
  const todosPerPage = 9;

  // ✅ Calculate tasks for current page
  const indexOfLastTodo = currentPage * todosPerPage;
  const indexOfFirstTodo = indexOfLastTodo - todosPerPage;
  const currentTodos = state.todos.slice(indexOfFirstTodo, indexOfLastTodo);

  // ✅ Total pages
  const totalPages = Math.ceil(state.todos.length / todosPerPage);

  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center text-white fw-bold bg-dark">All Tasks</h2>

      <div className="d-flex justify-content-between">
        <input
          type="text"
          placeholder="🔍 Search tasks..."
          onChange={(e) => setSearch(e.target.value)}
          className="form-control mb-3 rounded-pill shadow-sm px-3"
        />
        <div className="dropdown">
          <a
            className="btn btn-outline-dark dropdown-toggle"
            href="#"
            role="button"
            data-bs-toggle="dropdown"
            aria-expanded="false"
          >
            ALL TASK
          </a>
          <ul className="dropdown-menu">
            <li><a className="dropdown-item" href="#">All Task</a></li>
            <li><a className="dropdown-item" href="#">Completed</a></li>
            <li><a className="dropdown-item" href="#">IsCompleted</a></li>
          </ul>
        </div>

      </div>
      {state.todos.length === 0 ? (
        <p className="text-center text-muted">No tasks yet!</p>
      ) : (
        <>
          <div className="row g-4">
            {currentTodos.map((todo) => (
              <div key={todo.id} className="col-sm-12 col-md-6 col-lg-4">
                <div
                  className="card h-100 shadow-lg border-0"
                  style={{ backgroundColor: "white", borderRadius: "15px" }}
                >
                  <div className="card-body d-flex flex-column justify-content-between">
                    {/* ✅ Task Title + Description */}
                    <div>
                      <h5
                        className={`card-title fw-bold ${todo.isComplete
                          ? "text-decoration-line-through text-success"
                          : "text-dark"
                          }`}
                      >
                        {todo.name}
                      </h5>
                      <p className="card-text text-dark">{todo.description}</p>
                    </div>

                    {/* ✅ Status */}
                    <span
                      className={`badge ${todo.isComplete ? "bg-success" : "bg-danger text-dark"
                        } align-self-start mb-3`}
                    >
                      {todo.isComplete ? "✅ Completed" : "⏳ Pending"}
                    </span>

                    {/* ✅ Buttons below */}
                    <div className="d-flex justify-content-center">
                      <button
                        onClick={() =>
                          dispatch({ type: "TOGGLE_TODO", payload: todo.id })
                        }
                        className="btn btn-outline-info me-2"
                      >
                        Toggle
                      </button>
                      <button
                        onClick={() =>
                          dispatch({ type: "DELETE_TODO", payload: todo.id })
                        }
                        className="btn btn-outline-primary"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* ✅ Pagination Controls */}
          <nav className="mt-4">
            <ul className="pagination justify-content-center">
              {/* Previous */}
              <li className={`page-item ${currentPage === 1 && "disabled"}`}>
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage - 1)}
                >
                  Previous
                </button>
              </li>

              {/* Page Numbers */}
              {[...Array(totalPages)].map((_, index) => (
                <li
                  key={index}
                  className={`page-item ${currentPage === index + 1 ? "active" : ""
                    }`}
                >
                  <button
                    className="page-link"
                    onClick={() => setCurrentPage(index + 1)}
                  >
                    {index + 1}
                  </button>
                </li>
              ))}

              {/* Next */}
              <li
                className={`page-item ${currentPage === totalPages && "disabled"
                  }`}
              >
                <button
                  className="page-link"
                  onClick={() => setCurrentPage(currentPage + 1)}
                >
                  Next
                </button>
              </li>
            </ul>
          </nav>
        </>
      )}
    </div>
  );
};

export default ToDoList;
