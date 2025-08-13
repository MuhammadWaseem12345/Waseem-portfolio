  import React from 'react';
  import NavbarMain from './components/navbar/navbarMain';
  import HeroMain from './components/herosection/HeroMian';
  import SubheroSection from './components/herosection/SubheroSection';
  import AboutMeMain from './components/AboutSection/AboutMeMain';
  import HelperSection from './components/HelperSection';
  import SkillMain from './components/SkillSection/SkillMain';
  import SubSkillSection from './components/SkillSection/SubSkillSection';  
  import ExperienceMain from './components/ExperienceSection/ExperienceMain';
import ProjectMain from './components/ProjectSection/ProjectMain';
import ContactMeMain from './components/ContactsSection/ContactMeMain';
import FooterMain from './components/Footer/FooterMain';
import { motion, useScroll } from 'framer-motion';

function App() {
  const ScrollYProgress= useScroll().scrollYProgress;
  return (
<>
      <motion.div
      style={{
        scaleX:ScrollYProgress,
      }}
  className=' z-50 bg-linear-65 rounded-3xl from-purple-500 to-pink-500 origin-left w-full h-3 fixed top-0 left-0'> </motion.div> 
    <main className='font-[josefin sans]'> 
      <NavbarMain />
      <HeroMain />
      <SubheroSection />
      <AboutMeMain /> 
      <HelperSection/> 
      <SkillMain/> 
      <SubSkillSection/>
      <ExperienceMain/>
      <ProjectMain/>
      <ContactMeMain/>
      <FooterMain/>


    </main>
 
    </>
  );
}
export default App;