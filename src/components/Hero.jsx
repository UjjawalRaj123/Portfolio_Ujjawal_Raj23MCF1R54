import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section id="home" className="hero-section section">
      <div className="container hero-content">
        <div className="hero-text animate-fade-in">
          <p className="greeting">Hi there, I'm</p>
          <h1 className="name">Ujjawal Raj</h1>
          <h2 className="role">Full-Stack Engineer & MCA @ NITW</h2>
          <p className="bio">
            I am a Master of Computer Applications student at NIT Warangal. 
            I build scalable full-stack web applications and integrate machine learning models to solve complex problems. 
            Passionate about creating elegant, user-centric solutions.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View My Work</a>
            <a href="#contact" className="btn btn-outline">Contact Me</a>
          </div>
        </div>
        <div className="hero-visual animate-fade-in" style={{ animationDelay: '0.2s' }}>
          <div className="blob"></div>
          <div className="glass-card hero-glass">
             <div className="code-snippet">
               <pre>
                 <code>
{`const engineer = {
  name: "Ujjawal Raj",
  education: "NIT Warangal",
  skills: ["React", "Node.js", "Python"],
  problemSolver: true,
  interests: ["Cricket", "Gaming"]
};`}
                 </code>
               </pre>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
