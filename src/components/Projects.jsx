import React from 'react';
import './Projects.css';

const Projects = () => {
  const projectList = [
    {
      title: "Interviewshala",
      date: "July 2025",
      description: "An online platform designed to help students prepare for interviews and college entrance exams with mock tests, interview simulations, and skill-building educational content.",
      tags: ["React.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB", "Redux"],
      link: "https://github.com/UjjawalRaj123"
    },
    {
      title: "Purchase Prediction App",
      date: "August 2025",
      description: "A machine learning web app to predict customer shopping behavior from sales data. Features an interactive dashboard and models like Random Forest and XGBoost.",
      tags: ["Python", "Scikit-learn", "Random Forest", "XGBoost", "Streamlit"],
      link: "https://github.com/UjjawalRaj123"
    },
    {
      title: "Contact Book MySQL",
      date: "May 2024",
      description: "A secure full-stack contact management system supporting 2K+ entries with role-based access control. Built REST APIs secured with JWT and containerized with Docker.",
      tags: ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "Docker"],
      link: "https://github.com/UjjawalRaj123"
    }
  ];

  return (
    <section id="projects" className="section projects-section">
      <div className="container">
        <h2 className="section-title">Personal Projects</h2>
        <div className="projects-grid">
          {projectList.map((project, index) => (
            <div key={index} className="project-card glass-panel">
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-date">{project.date}</span>
                </div>
                <p className="project-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag">{tag}</span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="btn btn-outline project-link">GitHub Repo</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
