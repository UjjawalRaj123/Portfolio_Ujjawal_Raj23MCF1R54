import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["C", "C++", "Python", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Frameworks & Libraries",
      skills: ["ReactJs", "ExpressJs", "NodeJs", "Tailwind CSS", "Streamlit"]
    },
    {
      title: "Databases",
      skills: ["MySQL", "MongoDB"]
    },
    {
      title: "Tools & Platforms",
      skills: ["VS Code", "Git", "GitHub", "Postman API", "Docker"]
    },
    {
      title: "Coursework",
      skills: ["DSA", "DBMS", "Web Development", "OS", "OOP"]
    },
    {
      title: "Soft Skills",
      skills: ["Leadership", "Teamwork", "Communication", "Problem Solving"]
    }
  ];

  return (
    <section id="skills" className="section skills-section">
      <div className="container">
        <h2 className="section-title">Technical Skills</h2>
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-card glass-panel">
              <h3 className="skill-category-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span key={idx} className="skill-tag">{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
