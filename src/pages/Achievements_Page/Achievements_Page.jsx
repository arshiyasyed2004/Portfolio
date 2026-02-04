import React from "react";
import "./Achievements_Page.css";

const Achievements_Page = () => {
  return (
    <div className="Achievements_Page" id="achievements">
      <div className="Achievements_Card">
        <h2 className="Achievements_Title">ACHIEVEMENTS</h2>

        <div className="Achievements_Content">
          <p>
            • Smart India Hackathon 2023 – Selected among the top 30 teams in GITAM
            for developing an innovative smart solution.
          </p>

          <p>
            • Treasurer, WLF Club (2023–24) – Helped the club earn the title of
            “Most Active Club 2023–24.”
          </p>

          <p>
            • Marketing Lead, GUSAC Club (2023–24) – Successfully led 10+
            tech campaigns and cross-college outreach programs.
          </p>

          <p>
            • Participated in coding competitions, AI/ML workshops,
            and multiple university-level technical events.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Achievements_Page;
