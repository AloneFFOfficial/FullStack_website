'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Project } from '@/types';
import { FaEye, FaCode, FaArrowLeft } from 'react-icons/fa';
import Link from 'next/link';

const ProjectsPage = () => {
  const [projects, setProjects] = useState<Project[]>([]);

  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const response = await fetch('/data/projects.json');
        const data = await response.json();
        setProjects(data);
      } catch (error) {
        console.error('Error fetching projects:', error);
      }
    };

    fetchProjects();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 to-gray-800">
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
          className="text-4xl text-white font-extrabold text-center mb-16 p-4"
        >
          <i className="fas fa-laptop-code mr-4"></i> All <span className="text-yellow-300">Projects</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto px-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.name}
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              <img 
                src={`/images/projects/${project.image}.png`}
                alt={project.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold text-gray-800 mb-3">{project.name}</h3>
                <p className="text-gray-600 mb-4">{project.desc}</p>
                <div className="flex gap-3">
                  <a 
                    href={project.links.view} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-blue-600 text-white px-4 py-2 rounded text-center hover:bg-blue-700 transition-colors duration-300"
                  >
                    <FaEye className="inline mr-2" /> View
                  </a>
                  <a 
                    href={project.links.code} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-gray-800 text-white px-4 py-2 rounded text-center hover:bg-gray-900 transition-colors duration-300"
                  >
                    <FaCode className="inline mr-2" /> Code
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ProjectsPage;