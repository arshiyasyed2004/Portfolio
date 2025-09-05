import React from 'react';
import Nav_Bar from "../../components/Nav_Bar/Nav_Bar.jsx";
import './Landing_Page.css';
import Landing_PageBackground from '../../components/Backgrounds/Landing_PageBackground/Landing_PageBackground.jsx';

const Landing_Page = () => {
  return (
    <>
    <Landing_PageBackground />
    <div className="LandingPage">
      <h1 className="Title">C SYED ARSHIYA ANJUM</h1>
      <h2 className="Subtitle">A PROGRAMMER</h2>
      <h3 className="Work">Work in Progress</h3>
    </div>
    </>
  )
}

export default Landing_Page;
