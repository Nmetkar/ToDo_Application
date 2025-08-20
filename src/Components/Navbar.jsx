import React from 'react'
import { Link } from 'react-router-dom';
import "./Navbar.css";
import logo from "../images/logo.jpg";

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg stylish-navbar">
      <div className="container-fluid">
        {/* Brand / Logo */}
        <Link className="navbar-brand stylish-logo" to="/">
          <img src={logo} alt="Logo" style={{ height: "50px", marginRight: "8px" }} />
          TODOIST
        </Link>

        {/* Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarTogglerDemo03"
          aria-controls="navbarTogglerDemo03"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Menu Items */}
        <div className="collapse navbar-collapse" id="navbarTogglerDemo03">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
            <li className="nav-item nav-home">
              <Link className="nav-link text-white" to="/">Home</Link>
            </li>
            <li className="nav-item nav-about">
              <Link className="nav-link text-white" to="/about">About</Link>
            </li>
            <li className="nav-item nav-create">
              <Link className="nav-link text-white" to="/createTask">TodoForm</Link>
            </li>
            <li className="nav-item nav-contact">
              <Link className="nav-link text-white" to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
