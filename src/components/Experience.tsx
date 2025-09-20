'use client';

import { motion } from 'framer-motion';
import { FaArrowRight } from 'react-icons/fa';

const Experience = () => {
  const experienceData = [
    {
      company: "Feiver",
      position: "Full Stack Developer | Freelancer",
      duration: "Dec 2024 - present"
    },
    {
      company: "IIC - SLC",
      position: "Technical Team Head | Self Employed",
      duration: "Oct 2024 - present"
    },
    {
      company: "IIC - SLC",
      position: "Technical Team Member | Self Employed",
      duration: "Jan 2024 - Oct 2024"
    },
    {
      company: "FPCS - SLC",
      position: "WordPress Developer | Self Employed",
      duration: "Aug 2023 - Nov 2024"
    }
  ];

  return (
    <section id="experience" className="py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl text-gray-800 font-extrabold text-center mb-16"
      >
        <i className="fas fa-briefcase mr-4"></i> Experience
      </motion.h2>

      <div className="relative max-w-6xl mx-auto">
        <div className="absolute w-1 bg-blue-900 top-0 bottom-0 left-1/2 transform -translate-x-1/2 -z-10"></div>
        
        {experienceData.map((exp, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className={`relative p-10 mx-10 bg-orange-400 rounded-md mb-8 w-1/2 ${
              index % 2 === 0 ? 'left-0' : 'left-1/2'
            }`}
          >
            {/* Timeline circle */}
            <div className="absolute w-6 h-6 bg-white border-4 border-orange-400 rounded-full top-4 z-10 font-bold text-blue-900 text-center text-lg"
                 style={{ [index % 2 === 0 ? 'right' : 'left']: '-17px' }}>
              <i className="fas fa-briefcase"></i>
            </div>
            
            {/* Arrow */}
            <div 
              className="absolute w-0 h-0 top-6 z-10"
              style={{
                [index % 2 === 0 ? 'right' : 'left']: '30px',
                borderTop: '10px solid transparent',
                borderBottom: '10px solid transparent',
                [index % 2 === 0 ? 'borderLeft' : 'borderRight']: '10px solid #f68c09'
              }}
            ></div>
            
            <div className="text-sm pt-6 pl-6">
              <h2 className="text-xl font-semibold">{exp.company}</h2>
            </div>
            <div className="ml-6 pb-4">
              <h3 className="text-lg font-semibold">{exp.position}</h3>
              <p className="text-sm">{exp.duration}</p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-12">
        <motion.a
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          href="/experience"
          className="relative leading-none px-12 py-6 rounded-lg transition-all duration-500 text-white bg-blue-600 shadow-lg text-center hover:bg-blue-800"
        >
          <span className="font-semibold text-lg font-nunito">View All</span>
          <FaArrowRight className="ml-2 text-lg transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>
      </div>
    </section>
  );
};

export default Experience;