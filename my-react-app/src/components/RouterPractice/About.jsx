import React from "react";

const About = () => {
  return (
    <section className="page about">
      <div className="about-container">

        {/* INTRO */}
        <div className="about-intro">
          <h1>About Me</h1>
          <p className="about-name">
            Hi, I’m <span>Karamjit Kaur</span>
          </p>

          <p className="about-text">
            I am a passionate <strong>Frontend Web Developer</strong> with a
            strong interest in building modern, responsive, and user-friendly
            web applications. I enjoy transforming ideas into visually appealing
            and functional digital experiences.
          </p>

          <p className="about-text">
            My focus is on writing clean, reusable code and creating interfaces
            that provide an excellent user experience. I continuously explore
            new frontend technologies to stay up-to-date with industry trends.
          </p>
        </div>

        {/* SKILLS */}
        <div className="about-section">
          <h2>Skills & Expertise</h2>

          <div className="skill-boxes">
            <div className="box">
              <h3>Technical Skills</h3>
              <ul>
                <li>HTML5 & Semantic Markup</li>
                <li>CSS3, Flexbox & Grid</li>
                <li>JavaScript (ES6+)</li>
                <li>React.js</li>
                <li>Git & GitHub</li>
              </ul>
            </div>

            <div className="box">
              <h3>Soft Skills</h3>
              <ul>
                <li>Problem Solving</li>
                <li>Team Collaboration</li>
                <li>Communication</li>
                <li>Time Management</li>
              </ul>
            </div>

            <div className="box">
              <h3>Education</h3>
              <p><strong>10th Standard</strong></p>
              <p>Govt. Adarsh Sen. Sec. School</p>
              <p>CGPA: 7.5</p>

              <br />

              <p><strong>12th Standard</strong></p>
              <p>Govt. Adarsh Sen. Sec. School</p>
              <p>CGPA: 8.7</p>
            </div>
          </div>
        </div>

        {/* WEB DEVELOPMENT INFO */}
        {/* <div className="about-section">
          <h2>What I Do</h2>

          <p className="about-text">
            I specialize in frontend web development, focusing on responsive
            layouts, interactive UI components, and performance-optimized
            applications. I enjoy working with React to build scalable and
            maintainable user interfaces.
          </p>

          <p className="about-text">
            My goal is to create websites that are not only visually appealing
            but also accessible, fast, and easy to use across all devices.
          </p> */}
        </div>

      {/* </div> */}
    </section>
  );
};

export default About;
