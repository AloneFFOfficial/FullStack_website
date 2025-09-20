'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Project } from '@/types';
import { FaEye, FaCode, FaArrowRight } from 'react-icons/fa';

const Projects = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/data/projects.json');
        const data = await response.json();
        setProjects(data.slice(0, 6)); // Show only first 6 projects
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };

    fetchProjects();
  }, []);

  return (
    <section id="work" className="bg-gradient-to-b from-gray-900 to-gray-800 py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl text-white font-extrabold text-center mb-16 p-4"
      >
        <i className="fas fa-laptop-code mr-4"></i> Projects <span className="text-yellow-300">Made</span>
      </motion.h2>

      <div className="flex flex-wrap gap-6 m-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.name}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.1 }}
            viewport={{ once: true }}
            className="flex-1 min-w-80 rounded-lg shadow-lg relative overflow-hidden h-80 group"
          >
            <img 
              src={`/images/projects/${project.image}.png`}
              alt={project.name}
              className="h-full w-full object-cover"
            />
            <div className="h-full w-full absolute top-4/5 left-0 bg-white bg-opacity-90 flex flex-col group-hover:top-1/4 transition-all duration-300">
              <div className="flex flex-row justify-between items-center h-18 w-full pl-4 bg-yellow-400">
                <h3 className="text-2xl font-semibold">{project.name}</h3>
              </div>
              <div className="m-8 flex flex-col justify-center">
                <p className="text-lg text-gray-700 mb-4">{project.desc}</p>
                <div className="flex justify-between w-full mt-8">
                  <a 
                    href={project.links.view} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block px-10 py-6 rounded-lg text-lg text-white bg-black mr-8 hover:bg-purple-600 transition-colors duration-300"
                  >
                    <FaEye className="inline mr-2" /> View
                  </a>
                  <a 
                    href={project.links.code} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="inline-block px-10 py-6 rounded-lg text-lg text-white bg-black hover:bg-purple-600 transition-colors duration-300"
                  >
                    Code <FaCode className="inline ml-2" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="flex justify-center mt-8">
        <motion.a
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          href="/projects"
          className="relative leading-none px-12 py-6 rounded-lg transition-all duration-500 text-white font-bold border-2 border-white shadow-lg text-center hover:bg-white hover:text-black"
        >
          <span className="font-semibold text-lg font-nunito">View All</span>
          <FaArrowRight className="ml-2 text-lg transition-transform duration-300 group-hover:translate-x-1" />
        </motion.a>
      </div>
    </section>
  );
};

export default Projects;