import React from 'react';

const About = () => {
  return (
    <section id="about">
      <h2>About Me</h2>
      <div className="about-content">
        <div className="about-image">
          <img src="https://images.unsplash.com/photo-1555066931-4365d1469c9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1770&q=80" alt="Aayush Patidar" />
        </div>
        <div className="about-text">
          <p>
            I'm Aayush Patidar, a passionate MERN stack developer with a keen eye for design and a love for building beautiful, functional, and user-friendly web applications. I'm always eager to learn new technologies and improve my skills.
          </p>
          <h3>My Skills</h3>
          <div className="skills">
            <span>MongoDB</span>
            <span>Express.js</span>
            <span>React</span>
            <span>Node.js</span>
            <span>JavaScript</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>Git</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;