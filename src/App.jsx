import { Routes, Route } from "react-router-dom";
import Nav_Bar from "./components/Nav_Bar/Nav_Bar";

import Landing_Page from "./pages/Landing_Page/Landing_Page";
import AboutMe_Page from "./pages/AboutMe_Page/AboutMe_Page";
import Projects_Page from "./pages/Projects_Page/Projects_Page";
import Skills_Page from "./pages/Skills_Page/Skills_Page";
import OtherWorks_Page from "./pages/OtherWorks_Page/OtherWorks_Page";
import Experience_Page from "./pages/Experience_Page/Experience_Page";
import Achievements_Page from "./pages/Achievements_Page/Achievements_Page";
import Certifications_Page from "./pages/Certifications_Page/Certifications_Page";

const App = () => {
  return (
    <>
      <Nav_Bar />

      <Routes>
        <Route path="/" element={<Landing_Page />} />
        <Route path="/about" element={<AboutMe_Page />} />
        <Route path="/projects" element={<Projects_Page />} />
        <Route path="/skills" element={<Skills_Page />} />
        <Route path="/otherworks" element={<OtherWorks_Page />} />
        <Route path="/experience" element={<Experience_Page />} />
        <Route path="/achievements" element={<Achievements_Page />} />
        <Route path="/certifications" element={<Certifications_Page />} />
      </Routes>
    </>
  );
};

export default App;
