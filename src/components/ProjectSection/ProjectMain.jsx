import React from 'react';
import { motion } from 'framer-motion';
import { fadeIn } from '../../framerMotion/Variants';
import ProjectSingle from './ProjectSingle';
import ProjectText from './ProjectText';
import ECommerceWebsite from '../../../public/imgs/ECommerceWebsite.jpg';
import DieceGame from '../../../public/imgs/DieceGame.jpg';
import AgeCalculator from '../../../public/imgs/AgeCalculator.jpg';

const Projects = [
  {
    name: 'E-Commerce',
    year: 'Nov 2024',
    image: ECommerceWebsite,
    align: 'right'
  },
  {
    name: 'Diece Game',
    year: 'jan 2025',
    image: DieceGame,
    align: 'right'
  },
   {
    name: 'AgeCalculator',
    year: 'Apr 2025',
    image: AgeCalculator,
    align: 'right'
  }
];

const ProjectMain = () => {
  return (
    <div id='projects'>
      <motion.div
        variants={fadeIn('up', 0.2)}
        initial='hidden'
        whileInView='show'
        viewport={{ once: true, amount: 0.3 }}
      >
        <ProjectText />
      </motion.div>

      <div>
        {Projects.map((project, index) => (
          <motion.div
            key={index}
            variants={fadeIn('up', 0.4 + index * 0.3)}
            initial='hidden'
            whileInView='show'
            viewport={{ once: true, amount: 0.3 }}
          >
            <ProjectSingle
              name={project.name}
              year={project.year}
              image={project.image}
              align={project.align}
            />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ProjectMain;
