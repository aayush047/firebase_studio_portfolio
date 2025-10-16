import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: 'Chat App',
      description: 'A real-time chat application built with the MERN stack and Socket.io.',
      image: 'https://via.placeholder.com/300x200',
      liveLink: 'https://aayush-chat.vercel.app/',
      codeLink: '#',
    },
    {
      title: 'Bug Tracker',
      description: 'A bug tracking application to manage and resolve issues in your projects.',
      image: 'https://via.placeholder.com/300x200',
      liveLink: 'http://lastry.bugsbon.com/',
      codeLink: '#',
    },
  ];

  return (
    <section id="projects">
      <h2>My Projects</h2>
      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project" key={index}>
            <img src={project.image} alt={project.title} />
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-links">
              <a href={project.liveLink} target="_blank" rel="noopener noreferrer" className="project-btn">Live Demo</a>
              <a href={project.codeLink} target="_blank" rel="noopener noreferrer" className="project-btn">View Code</a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Projects;