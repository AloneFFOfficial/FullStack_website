'use client';

import { motion } from 'framer-motion';

const Education = () => {
  const educationData = [
    {
      degree: "Bachelor of Science in Physical Science with Chemistry",
      institution: "Shyam Lal College(University of Delhi) | SLC(DU)",
      duration: "2023-2027 | Pursuing",
      image: "https://shyamlale.du.ac.in/wp-content/uploads/2022/01/7-rotated.jpeg"
    },
    {
      degree: "HSC Science | Computer Science",
      institution: "CCDS | CBSE",
      duration: "2021-2023| Completed",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTCdCLriULZNZNnVBwlK5BO32Jfp1O_bo3ysg&s"
    }
  ];

  return (
    <section id="education" className="bg-blue-50 min-h-80vh py-20">
      <motion.h1 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl text-gray-800 font-extrabold text-center mb-8"
      >
        <i className="fas fa-graduation-cap mr-4"></i> My <span className="text-purple-600">Education</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        viewport={{ once: true }}
        className="text-lg text-center font-nunito font-semibold mt-2 mb-16"
      >
        Education is not the learning of facts, but the training of the mind to think.
      </motion.p>

      <div className="flex flex-wrap justify-center items-center flex-col">
        {educationData.map((edu, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
            viewport={{ once: true }}
            className="flex flex-row w-4/5 rounded-lg shadow-lg text-center relative mt-8 overflow-hidden transition-all duration-300 bg-white hover:scale-105 hover:shadow-xl"
          >
            <div className="flex-1 w-full">
              <img 
                draggable={false}
                src={edu.image}
                alt={edu.institution}
                className="object-cover relative w-full h-full"
              />
            </div>
            <div className="relative flex flex-col p-4 flex-wrap flex-1">
              <h3 className="text-2xl text-blue-900 py-2 font-semibold text-left ml-4">
                {edu.degree}
              </h3>
              <p className="text-lg ml-4 text-left">
                {edu.institution}
              </p>
              <h4 className="text-xl text-green-600 text-left m-4 font-nunito font-bold">
                {edu.duration}
              </h4>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Education;