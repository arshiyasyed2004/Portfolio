import Landing_Page from "./pages/Landing_Page/Landing_Page";
import Landing_PageBackground from "./components/Backgrounds/Landing_PageBackground/Landing_PageBackground";
import Nav_Bar from "./components/Nav_Bar/Nav_Bar";
import AboutMe_Page from "./pages/AboutMe_Page/AboutMe_Page";
const App = ()=>{
  return (
    <>
    <Nav_Bar />
    <Landing_Page/> 
    {/*<AboutMe_Page /> */}
    </>
    
    
  );
}

export default App;