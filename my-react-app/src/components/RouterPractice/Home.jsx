import React from "react";
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";

const Home = () => {
  const downloadResume = () => {
    window.open("/resume.pdf", "_blank");
  };

  return (
    <section className="home">
      <div className="home-container">
        
        {/* LEFT CONTENT */}
        <div className="home-text">
          <p className="welcome">Hi and welcome to</p><br/>

          <h1>
            My <span>Portfolio</span> <br /> Website
          </h1>

          <p className="desc">
            I am your friendly neighbourhood web developer.
          </p>

          {/* SOCIAL ICONS */}
          <div className="social-icons">
            <a href="https://github.com/" target="_blank" rel="noopener noreferrer">
              <FaGithub />
            </a>

            <a href="https://www.linkedin.com/" target="_blank" rel="noopener noreferrer">
              <FaLinkedin />
            </a>

            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer">
              <FaInstagram />
            </a>
          </div>

          {/* DOWNLOAD RESUME BUTTON */}
          <button 
          className="btn" 
          onClick={() => window.open("resume.pdf","_blank")}>
            Download Resume
          </button>
        </div>

      </div>
    </section>
  );
};

export default Home;
