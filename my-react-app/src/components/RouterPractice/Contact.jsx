import React, { useState } from "react";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    github: "",
    message: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const validate = () => {
    let newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const submitHandler = (e) => {
    e.preventDefault();

    if (!validate()) return;

    console.log("Contact Form Data:", formData);
    alert("Thank you! Your message has been sent.");

    setFormData({
      name: "",
      email: "",
      github: "",
      message: "",
    });
  };

  return (
    <section className="page contact">
      <header className="contact-header">
        <h1>Get in Touch</h1>
        <p>
          Feel free to reach out for projects, collaborations, or any queries.
        </p>
      </header>

      {/* Contact Info */}
      <div className="contact-grid">
        <div className="card">
          <h3>📍 Location</h3>
          <p>India</p>
        </div>

        <div className="card">
          <h3>📧 Email</h3>
          <p>karambbhullar@gmail.com</p>
        </div>

        <div className="card">
          <h3>🐱 GitHub</h3>
          <p>github.com/karamjit</p>
        </div>
      </div>

      {/* Contact Form */}
      <form className="contact-form" onSubmit={submitHandler} noValidate>
        <div className="form-group">
          <label>Name *</label>
          <input
            type="text"
            name="name"
            placeholder="Your full name"
            value={formData.name}
            onChange={handleChange}
          />
          {errors.name && <span className="error">{errors.name}</span>}
        </div>

        <div className="form-group">
          <label>Email *</label>
          <input
            type="email"
            name="email"
            placeholder="your@email.com"
            value={formData.email}
            onChange={handleChange}
          />
          {errors.email && <span className="error">{errors.email}</span>}
        </div>

        <div className="form-group">
          <label>GitHub Profile</label>
          <input
            type="text"
            name="github"
            placeholder="github.com/username"
            value={formData.github}
            onChange={handleChange}
          />
        </div>

        <div className="form-group">
          <label>Message *</label>
          <textarea
            name="message"
            rows="5"
            placeholder="Write your message..."
            value={formData.message}
            onChange={handleChange}
          ></textarea>
          {errors.message && (
            <span className="error">{errors.message}</span>
          )}
        </div>

        <button type="submit" className="btn-primary">
          Send Message
        </button>
      </form>
    </section>
  );
};

export default Contact;
