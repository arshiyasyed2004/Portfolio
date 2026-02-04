import React from 'react';
import './Projects_Page.css';

const Projects_Page = () => {
  return (
    <div className='Projects_Page'>
      <div className='Projects_Card'>
        <h2 className='Projects_Title'>PROJECTS</h2>

        <p className='Projects_Content'>
          <strong>Project Title:</strong> MediaSphere PDF Viewer
          <br />
          <strong>Tech Stack Used:</strong> Electron.js, JavaScript
          <br /><br />

          <strong>Summary:</strong>
          <br />
          A dedicated cross-platform PDF viewer built as part of the MediaSphere suite,
          designed for smooth PDF rendering and intuitive navigation.
          <br /><br />

          <strong>Features:</strong>
          <br />
          • Supports high-quality PDF rendering with smooth scrolling and zoom controls.
          <br />
          • Dark-themed UI for enhanced readability during prolonged usage.
          <br />
          • Cross-platform compatibility using Electron.js for Windows, macOS, and Linux.
          <br />
          • Lightweight architecture ensuring fast load times and minimal resource usage.
          <br /><br />
        </p>

      </div>
    </div>
  );
};

export default Projects_Page;
