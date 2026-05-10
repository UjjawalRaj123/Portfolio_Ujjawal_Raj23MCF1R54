import React from 'react';
import './About.css';

const About = () => {
  return (
    <section id="about" className="section about-section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text glass-panel">
            <p>
              I am a passionate <strong>Full-Stack & Machine Learning Engineer</strong> and an MCA student at the National Institute of Technology, Warangal.
            </p>
            <p>
              I have a strong foundation in building dynamic, highly responsive web applications and deploying scalable machine learning models. My journey is driven by an insatiable curiosity to solve complex technical challenges and optimize system performance.
            </p>
            <div className="education-section mt-4">
              <h3 className="sub-title">Education</h3>
              <ul className="timeline">
                <li>
                  <strong>National Institute of Technology, Warangal</strong>
                  <span>Aug 2023 - Jun 2026</span>
                  <p>Master of Computer Applications (MCA)</p>
                </li>
                <li>
                  <strong>Aryabhatta Knowledge University, Patna</strong>
                  <span>Jun 2019 - Jun 2022</span>
                  <p>Bachelor of Computer Applications (BCA)</p>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="about-sidebar">
            <div className="info-card glass-panel mb-4">
              <h3 className="sub-title">Achievements</h3>
              <ul className="list-styled">
                <li>Achieved <strong>AIR 286</strong> in NIMCET 2023</li>
                <li>Solved <strong>400+</strong> coding problems across platforms</li>
              </ul>
            </div>
            
            <div className="info-card glass-panel">
              <h3 className="sub-title">Positions of Responsibility</h3>
              <ul className="list-styled">
                <li><strong>Team Lead:</strong> Led a 4-member team in Web Dev Hackathon "Noobathon", ranking among top teams.</li>
                <li><strong>Hostel Representative:</strong> Managed logistics for 1800+ residents, increasing event participation by 25%.</li>
                <li><strong>Captain:</strong> CPL NITW Cricket Team, coordinating strategy and practice sessions.</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
