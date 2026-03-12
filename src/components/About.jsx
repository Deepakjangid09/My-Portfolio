import React from 'react';

const About = () => {
  return (
    <section id="about" className="about">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        <div className="about-content">
          <div className="about-text">
            <p>
              Hey there! I'm Deepak Jangid — a passionate Frontend and Full Stack Developer who loves building clean,
              responsive, and user-friendly web applications. I specialize in React, Next.js, Tailwind CSS,
              JavaScript, and Node.js. Recently, I completed an internship at apexplanet software pvt ltd, where I gained hands-on
              experience developing real-world projects. I'm eager to keep learning, grow as a developer, and contribute to
              impactful projects that improve user experiences and create real value.
            </p>

            <div className="about-stats">
              <div className="stat">
                <div className="stat-number">20+</div>
                <div className="stat-label">Projects</div>
              </div>
              <div className="stat">
                <div className="stat-number">1+</div>
                <div className="stat-label">Years Experience</div>
              </div>
              <div className="stat">
                <div className="stat-number">2+</div>
                <div className="stat-label">Years Learning</div>
              </div>
            </div>
            </div>
        </div>
      </div>
     
    </section>
  );
};

export default About;
