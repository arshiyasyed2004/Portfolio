import React from "react";
import { useNavigate } from "react-router-dom";
import "./OtherWorks_Page.css";

const OtherWorks_Page = () => {
  const navigate = useNavigate(); // ✅ hook INSIDE component

  return (
    <div className="OtherWorks_Page">

      <div className="OtherWorks_Container">

        {/* EXPERIENCES */}
        <div
          className="OtherWorks_Card"
          onClick={() => navigate("/experience")}
        >
          <img
            src="/src/components/Images/saturn_smapp.webp"
            alt="Planet"
            className="OtherWorks_Planet"
          />
          <h3 className="OtherWorks_Title">EXPERIENCES</h3>
        </div>

        {/* ACHIEVEMENTS */}
        <div
          className="OtherWorks_Card"
          onClick={() => navigate("/achievements")}
        >
          <img
            src="/src/components/Images/neptune.png"
            alt="Planet"
            className="OtherWorks_Planet"
          />
          <h3 className="OtherWorks_Title">ACHIEVEMENTS</h3>
        </div>

        {/* CERTIFICATIONS */}
        <div
          className="OtherWorks_Card"
          onClick={() => navigate("/certifications")}
        >
          <img
            src="/src/components/Images/uranus.png"
            alt="Planet"
            className="OtherWorks_Planet"
          />
          <h3 className="OtherWorks_Title">CERTIFICATIONS</h3>
        </div>

      </div>
    </div>
  );
};

export default OtherWorks_Page;
