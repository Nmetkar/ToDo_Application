import React from "react";

const Contact = () => {
  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold text-primary">Contact Us</h1>
        <p className="lead text-muted">
          Have any questions or suggestions? We’d love to hear from you!
        </p>
      </div>

      <div className="row justify-content-center">
        <div className="col-md-8">
          {/* Contact Form */}
          <div className="card shadow-lg p-4" style={{background:"#d7a9f5ff"}}>
            <h4 className="mb-4 text-center text-dark fw-bold fs-2">Get in Touch</h4>
            <form>
              <div className="mb-3">
                <label htmlFor="name" className="form-label">
                  Your Name
                </label>
                <input
                  type="text"
                  className="form-control"
                  id="name"
                  placeholder="Enter your name"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="email" className="form-label">
                  Your Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  id="email"
                  placeholder="Enter your email"
                />
              </div>

              <div className="mb-3">
                <label htmlFor="message" className="form-label">
                  Message
                </label>
                <textarea
                  className="form-control"
                  id="message"
                  rows="4"
                  placeholder="Write your message here..."
                ></textarea>
              </div>

              <div className="text-center">
                <button type="submit" className="btn btn-primary px-4">
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Extra Info Section */}
      <div className="row text-center mt-5">
        <div className="col-md-4 mb-4">
          <i className="bi bi-geo-alt-fill text-danger fs-1"></i>
          <h5 className="mt-2">Our Address</h5>
          <p className="text-muted">Pune, Maharashtra, India</p>
        </div>

        <div className="col-md-4 mb-4">
          <i className="bi bi-envelope-fill text-success fs-1"></i>
          <h5 className="mt-2">Email Us</h5>
          <p className="text-muted">support@todoapp.com</p>
        </div>

        <div className="col-md-4 mb-4">
          <i className="bi bi-telephone-fill text-primary fs-1"></i>
          <h5 className="mt-2">Call Us</h5>
          <p className="text-muted">+91 98765 43210</p>
        </div>
      </div>
    </div>
  );
};

export default Contact;
