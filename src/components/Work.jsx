import React from 'react';
import { motion } from 'framer-motion';
import './Work.css';

const projects = [
  {
    title: 'Project One',
    description: 'A short description of the project.',
    imageUrl: 'https://via.placeholder.com/300',
  },
  {
    title: 'Project Two',
    description: 'A short description of the project.',
    imageUrl: 'https://via.placeholder.com/300',
  },
  {
    title: 'Project Three',
    description: 'A short description of the project.',
    imageUrl: 'https://via.placeholder.com/300',
  },
];

const Work = () => {
  return (
    <section id="work" className="work-section">
      <h2 className="work-title">My Work</h2>
      <div className="projects-container">
        {projects.map((project, index) => (
          <motion.div
            key={index}
            className="project-card"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.2 }}
          >
            <img src={project.imageUrl} alt={project.title} className="project-image" />
            <div className="project-info">
              <h3 className="project-title">{project.title}</h3>
              <p className="project-description">{project.description}</p>
              <button className="project-button">View Project</button>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Work;
