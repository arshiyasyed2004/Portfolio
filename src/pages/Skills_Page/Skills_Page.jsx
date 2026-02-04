import React from 'react';
import './Skills_Page.css';

const Skills_Page = () => {
  return (
    <div className="Skills_Page">
      <div className="Skills_Card">
        <h2 className="Skills_Title">SKILLS</h2>

        <div className="Skills_Content">
          <p><strong>Languages:</strong> Java, C, C++, Python (Basics), JavaScript</p>
          <p><strong>Web Technologies:</strong> HTML, CSS</p>
          <p><strong>Databases:</strong> MySQL</p>
          <p><strong>Operating Systems:</strong> Windows</p>
          <p><strong>Tools & Platforms:</strong> Git, Google Cloud, Salesforce, VS Code, Figma, React.js</p>
          <p><strong>Soft Skills:</strong> Communication, Teamwork, Leadership, Public Speaking</p>

          {/* Add more later — scroll will handle it */}
        </div>
      </div>
    </div>
  );
};

export default Skills_Page;
