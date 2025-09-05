import React from 'react';
import './AboutMe_Page.css';

const AboutMe_Page = () => {
  return (
    <div className='About_Me'>
      <div className='AboutMe_Card'>
        <h2 className='AboutMe_Title'>ABOUT ME</h2>
        <p className='AboutMe_Content'>
          I’m C Syed Arshiya Anjum, a passionate Computer Science and IoT engineering
          student at GITAM University, driven by curiosity and a love for solving real-world
          problems through technology. My journey so far has blended hands-on projects.
          <br /><br />
          I enjoy creating impactful solutions—whether it’s building cross-platform
          applications, designing efficient workflows, or exploring AI integrations.
          <br /><br />
          Beyond coding, I thrive in collaborative environments, love participating in
          hackathons, and am always eager to explore emerging tech trends. My goal is to
          bridge innovation with usability, crafting solutions that are not only functional
          but also engaging and accessible.
        </p>
      </div>
    </div>
  );
};

export default AboutMe_Page;
