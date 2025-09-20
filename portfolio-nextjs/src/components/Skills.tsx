'use client';

import { motion } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Skill } from '@/types';

const Skills = () => {
  const [skills, setSkills] = useState<Skill[]>([]);

  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch('/data/skills.json');
        const data = await response.json();
        setSkills(data);
      } catch (error) {
        console.error('Error fetching skills:', error);
      }
    };

    fetchSkills();
  }, []);

  return (
    <section id="skills" className="min-h-90vh bg-gradient-to-b from-purple-600 to-blue-600 py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl text-white font-extrabold text-center mb-16"
      >
        <i className="fas fa-laptop-code mr-4"></i> Skills & <span className="text-yellow-300">Abilities</span>
      </motion.h2>

      <div className="bg-black bg-opacity-40 text-white rounded-2xl p-8 w-11/12 mx-auto mt-8">
        <div className="grid grid-cols-6 gap-7 flex-wrap">
          {skills.map((skill, index) => (
            <motion.div
              key={skill.name}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="mb-4 p-3 rounded-2xl shadow-lg bg-black bg-opacity-90 transition-all duration-200 hover:shadow-xl hover:bg-opacity-100"
            >
              <div className="flex flex-col items-center gap-4 mt-4">
                <img 
                  src={skill.icon} 
                  alt={skill.name}
                  className="w-12 h-12"
                />
                <span className="text-xl font-medium font-poppins ml-2">
                  {skill.name}
                </span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;