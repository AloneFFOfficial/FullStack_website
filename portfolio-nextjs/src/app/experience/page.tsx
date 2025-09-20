'use client';

import { motion } from 'framer-motion';
import { FaArrowLeft, FaBriefcase } from 'react-icons/fa';
import Link from 'next/link';

const ExperiencePage = () => {
  const experienceData = [
    {
      company: "Feiver",
      position: "Full Stack Developer | Freelancer",
      duration: "Dec 2024 - present",
      description: "Working as a freelance full-stack developer, building web applications and providing technical solutions to clients."
    },
    {
      company: "IIC - SLC",
      position: "Technical Team Head | Self Employed",
      duration: "Oct 2024 - present",
      description: "Leading the technical team at Innovation and Incubation Cell of Shyam Lal College, managing technical projects and mentoring team members."
    },
    {
      company: "IIC - SLC",
      position: "Technical Team Member | Self Employed",
      duration: "Jan 2024 - Oct 2024",
      description: "Worked as a technical team member, contributing to various technical initiatives and projects within the Innovation and Incubation Cell."
    },
    {
      company: "FPCS - SLC",
      position: "WordPress Developer | Self Employed",
      duration: "Aug 2023 - Nov 2024",
      description: "Developed and maintained WordPress websites for the Faculty of Physical and Computer Sciences at Shyam Lal College."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="pt-20 pb-8">
        <Link 
          href="/"
          className="block text-center mb-8"
        >
          <motion.button
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="px-8 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300"
          >
            <FaArrowLeft className="inline mr-2" /> Go Back
          </motion.button>
        </Link>

        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-4xl text-gray-800 font-extrabold text-center mb-16"
        >
          <FaBriefcase className="inline mr-4" /> Work <span className="text-purple-600">Experience</span>
        </motion.h2>

        <div className="max-w-4xl mx-auto px-8">
          <div className="relative">
            <div className="absolute w-1 bg-blue-900 top-0 bottom-0 left-8 transform -translate-x-1/2"></div>
            
            {experienceData.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                className="relative mb-12 pl-20"
              >
                {/* Timeline circle */}
                <div className="absolute w-8 h-8 bg-white border-4 border-orange-400 rounded-full left-6 top-4 z-10 flex items-center justify-center">
                  <FaBriefcase className="text-blue-900 text-sm" />
                </div>
                
                <div className="bg-white rounded-lg shadow-lg p-6 border-l-4 border-orange-400">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">{exp.company}</h3>
                    <span className="text-sm text-gray-500 bg-gray-100 px-3 py-1 rounded-full">
                      {exp.duration}
                    </span>
                  </div>
                  
                  <h4 className="text-lg font-semibold text-blue-600 mb-3">
                    {exp.position}
                  </h4>
                  
                  <p className="text-gray-600 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;