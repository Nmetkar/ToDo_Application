import React from "react";

const Footer = () => {
  return (
    <footer className="text-light py-2 mt-5" style={{background:"gray"}}>
      <div className="container text-center">
        {/* Branding */}
        <h5 className="fw-bolder text-dark">Todoist</h5>
        <p className="text-muted small mb-3">
          Stay organized, stay productive 🚀
        </p>

        {/* Links */}
        <div className="mb-3 fw-bold">
          <a href="/" className="text-light text-decoration-none mx-2">
            Home
          </a>
          <a href="/about" className="text-light text-decoration-none mx-2">
            About Us
          </a>
          <a href="/contact" className="text-light text-decoration-none mx-2">
            Contact Us
          </a>
        </div>

        {/* Social Icons */}
        <div className="mb-3">
          <a href="#" className="text-light mx-2">
            <i className="bi bi-facebook fs-5"></i>
          </a>
          <a href="#" className="text-light mx-2">
            <i className="bi bi-twitter fs-5"></i>
          </a>
          <a href="#" className="text-light mx-2">
            <i className="bi bi-linkedin fs-5"></i>
          </a>
          <a href="#" className="text-light mx-2">
            <i className="bi bi-github fs-5"></i>
          </a>
        </div>

        {/* Copyright */}
        <p className="small text-muted mb-0">
          &copy; {new Date().getFullYear()} Todo Application. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
