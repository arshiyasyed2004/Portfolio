import React from "react";
import { useNavigate } from "react-router-dom";
import "./Nav_Bar.css";

const Nav_Bar = () => {
  const navigate = useNavigate();

  return (
    <div className="NavBar">
      <ul>
        <li onClick={() => navigate("/")}>Home</li>
        <li onClick={() => navigate("/about")}>About Me</li>
        <li onClick={() => navigate("/projects")}>Projects</li>
        <li onClick={() => navigate("/skills")}>Skills</li>
        <li onClick={() => navigate("/otherworks")}>Other Works</li>
      </ul>
    </div>
  );
};

export default Nav_Bar;
