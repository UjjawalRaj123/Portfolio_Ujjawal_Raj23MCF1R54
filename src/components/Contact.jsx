import React from 'react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <h2 className="section-title">Get In Touch</h2>
        <div className="contact-container">
          <div className="contact-info glass-panel">
            <h3>Let's build something amazing together.</h3>
            <p>
              I am currently open to new opportunities. Whether you have a question, a project idea, or just want to say hi, feel free to reach out!
            </p>
            <div className="contact-details">
              <p><strong>Email:</strong> <a href="mailto:rajujjawal6@gmail.com">rajujjawal6@gmail.com</a></p>
              <p><strong>Phone:</strong> +91-7488138272</p>
              <p><strong>Academic Email:</strong> <a href="mailto:ur23mcf1r54@student.nitw.ac.in">ur23mcf1r54@student.nitw.ac.in</a></p>
            </div>
            <div className="social-links mt-4">
              <a href="https://github.com/UjjawalRaj123" target="_blank" rel="noopener noreferrer" className="social-link glass-panel">GitHub</a>
              <a href="https://linkedin.com/in/Ujjawal-raj" target="_blank" rel="noopener noreferrer" className="social-link glass-panel">LinkedIn</a>
            </div>
          </div>
          <form className="contact-form glass-panel">
            <div className="form-group">
              <label htmlFor="name">Name</label>
              <input type="text" id="name" placeholder="John Doe" required />
            </div>
            <div className="form-group">
              <label htmlFor="email">Email</label>
              <input type="email" id="email" placeholder="john@example.com" required />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message</label>
              <textarea id="message" rows="5" placeholder="Your message here..." required></textarea>
            </div>
            <button type="submit" className="btn btn-primary submit-btn">Send Message</button>
          </form>
        </div>
      </div>
      <footer className="footer">
        <p>&copy; {new Date().getFullYear()} Ujjawal Raj. All rights reserved.</p>
      </footer>
    </section>
  );
};

export default Contact;
