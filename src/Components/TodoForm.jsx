import React, { useContext, useReducer, useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import {TodoContext} from '../Context/TodoContext';
import { useNavigate } from 'react-router-dom';

const TodoForm = () => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const {dispatch} = useContext(TodoContext)
  const navigate = useNavigate()

  function handleSubmit(event) {
    event.preventDefault();
    try{
         console.log(name, description)
    const payload = {
      name: name,
      description: description,
    };
    dispatch({ type:'ADD_TODO', payload:payload });
     setName("");
     setDescription("");
     navigate('/');
    }catch(error){
      console.log(error)
    }
  }

  return (
    <div
      className="container mx-auto border shadow rounded-3 p-3"
      style={{
        marginTop: '90px',
        width: '600px',
        background:
          "linear-gradient(0deg,rgba(191, 235, 138, 1) 27%, rgba(134, 217, 33, 1) 68%)",
      }}
    >
      <form onSubmit={handleSubmit}>
        <h1 className="text-center p-4">Create New Task</h1>

        {/* Name Input */}
        <div className="mb-3">
          <label className="form-label" htmlFor="name">Name</label>
          <input
            type="text"
            className="form-control"
            id="name"
            name="name"
            autoComplete="name"
            placeholder="Enter your name"
            value={name}
            onChange={(event) => setName(event.target.value)}
          />
        </div>

        {/* Description Input */}
        <div className="mb-3">
          <label className="form-label" htmlFor="description">Description</label>
          <textarea
            className="form-control"
            id="description"
            name="description"
            rows="4"   // ✅ number of visible lines
            placeholder="Enter your description"
            value={description}
            onChange={(event) => setDescription(event.target.value)}
          ></textarea>
        </div>

        <button type="submit" className="btn btn-dark mx-auto d-block my-3">
          Submit
        </button>
      </form>
    </div>
    
  )
}

export default TodoForm;
