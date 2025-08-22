import React from "react";

const About = () => {
  return (
    <div className="container my-5">
      {/* Heading */}
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold" style={{color:"#f2ff04"}}>About Us</h1>
        <p className="lead text-muted">
          Get to know more about our journey, vision, and mission.
        </p>
      </div>

      {/* Content Section */}
      <div className="row align-items-center">
        {/* Image Section */}
        <div className="col-md-6 mb-4">
          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f"
            alt="Our Team"
            className="img-fluid rounded shadow"
          />
        </div>

        {/* Text Section */}
        <div className="col-md-6">
          <h2 className="fw-bold">Who We Are</h2>
          <p className="text-muted">
            We are a passionate team dedicated to building simple and effective
            solutions. Our Todo App is designed to help you stay organized,
            productive, and stress-free. With easy-to-use features and a clean
            design, we aim to make task management enjoyable for everyone.
          </p>
          <p className="fst-italic text-success">
            "Productivity is never an accident. It is always the result of a
            commitment to excellence, intelligent planning, and focused effort."
          </p>
        </div>
      </div>

      {/* Extra Section */}
      <div className="row text-center mt-5">
        <div className="col-md-4 mb-4">
          <img
            src="https://images.unsplash.com/photo-1507537297725-24a1c029d3ca"
            alt="Mission"
            className="img-fluid rounded-circle shadow"
          />
          <h5 className="mt-3">Our Mission</h5>
          <p className="text-muted">To simplify lives by organizing tasks.</p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src="https://images.unsplash.com/photo-1485217988980-11786ced9454"
            alt="Vision"
            className="img-fluid rounded-circle shadow"
          />
          <h5 className="mt-3">Our Vision</h5>
          <p className="text-muted">
            To empower individuals with productivity tools.
          </p>
        </div>

        <div className="col-md-4 mb-4">
          <img
            src="https://images.unsplash.com/photo-1522075469751-3a6694fb2f61"
            alt="Team"
            className="img-fluid rounded-circle shadow"
          />
          <h5 className="mt-3">Our Team</h5>
          <p className="text-muted">
            Creative minds working together for a better tomorrow.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
