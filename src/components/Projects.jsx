import React from 'react';

const Projects = () => {
  const projectsData = [
    {
      id: 1,
      title: 'Agrovision',
      description: 'AgroVision is an AI-powered smart agriculture solution designed to help farmers make data-driven decisions.',
      links: [
        { text: 'Live', url: 'https://github.com/Deepakjangid09/agrovision' },
        { text: 'GitHub', url: 'https://github.com/Deepakjangid09/agrovision' }
      ]
    },
    {
      id: 2,
      title: 'voice-assistant',
      description: 'A voice-controlled assistant application built with React and Node.js.',

      links: [
        { text: 'Live', url: 'https://github.com/Deepakjangid09/voice-assistent' },
        { text: 'GitHub', url: 'https://github.com/Deepakjangid09/voice-assistent' }
      ]
    },
    {
      id: 3,
      title: 'Turist-Guide',
      description: 'The Tourist Guide System is a software application designed to help tourists explore destinations easily and efficiently by providing complete information about tourist places, hotels, restaurants, transportation..',
      links: [
        { text: 'Live', url: 'https://github.com/Deepakjangid09/Turist-Guide' },
        { text: 'GitHub', url: 'https://github.com/Deepakjangid09/Turist-Guide' }
      ]
    },
    {
      id: 4,
      title: 'Population-Prediction-System',
      description: 'The Population Prediction System is a software application designed to predict population trends and demographics for urban planning and resource allocation.',
      links: [
        { text: 'Live', url: 'https://github.com/Deepakjangid09/Population-Prediction-System' },
        { text: 'GitHub', url: 'https://github.com/Deepakjangid09/Population-Prediction-System' }
      ]
    },
    {
      id: 5,
      title: 'AI-JOB-TRACKER',
      description: 'The AI Job Tracker is a software application designed to help job seekers track their applications and manage their job search process efficiently.',
      links: [
        { text: 'Live', url: 'https://github.com/Deepakjangid09/AI-JOB-TRACKER-main' },
        { text: 'GitHub', url: 'https://github.com/Deepakjangid09/AI-JOB-TRACKER-main' }
      ]
    },

  ];

  return (
    <section id="projects" className="projects">
      <div className="container">
        <h2 className="section-title">Projects</h2>
        <div className="projects-grid">
          {projectsData.map((project) => (
            <div key={project.id} className="project-card">
              <div className="project-image">💻</div>
              <div className="project-content">
                <h3 className="project-title">{project.title}</h3>
                <p className="project-description">{project.description}</p>
                <div className="project-links">
                  {project.links.map((link, index) => (
                    <a
                      key={index}
                      href={link.url}
                      className="project-link"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {link.text}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
