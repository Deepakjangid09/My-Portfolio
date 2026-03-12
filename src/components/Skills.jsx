import React from 'react';

const Skills = () => {
  const skillsData = [
    {
      name: 'Programming Languages',
      items: ['C', 'C++', 'Java', 'JavaScript', 'Python', 'SQL']
    },
    {
        name: 'Frontend',
        items: ['React', 'Tailwind CSS', 'HTML5', 'CSS3', 'Bootstrap']
    },
    {
      name: 'Backend',
      items: ['Node.js', 'Express', 'MongoDB', 'Firebase', 'REST APIs']
    },
    {
      name: 'Tools & Others',
      items: ['Git', 'GitHub', 'VS Code', 'Figma', 'DevTools']
    },
    {
        name: 'Frameworks & Libraries',
        items: ['React', 'Next.js', 'Tailwind CSS', 'PyTorch', 'TensorFlow', 'Bootstrap']
    },
    {
        name: 'Machine Learning & AI',
        items: ['Scikit-learn', 'Keras', 'PyTorch', 'TensorFlow', 'Pandas', 'NumPy']
    },
    {
        name: 'Soft Skills',
        items: ['Problem Solving', 'Team Collaboration', 'Effective Communication', 'Adaptability', 'Time Management']
    }
  ];

  return (
    <section id="skills" className="skills">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        <div className="skills-grid">
          {skillsData.map((skillCategory, index) => (
            <div key={index} className="skill-card">
              <div className="skill-name">{skillCategory.name}</div>
              <div className="skill-items">
                {skillCategory.items.map((item, idx) => (
                  <span key={idx} className="skill-item">
                    {item}
                  </span>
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
