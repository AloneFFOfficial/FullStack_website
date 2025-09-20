'use client';

import { motion } from 'framer-motion';
import { FaChevronRight } from 'react-icons/fa';

const About = () => {
  const downloadResume = () => {
    const link = document.createElement('a');
    link.href = '/pdf/Profile.pdf';
    link.download = 'Chaitanya_Lohani_Resume.pdf';
    link.click();
  };

  return (
    <section id="about" className="bg-white min-h-screen py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl text-gray-800 font-extrabold text-center mb-16"
      >
        <i className="fas fa-user-alt mr-4"></i> About <span className="text-purple-600">Me</span>
      </motion.h2>

      <div className="flex flex-row gap-8 flex-wrap p-16">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center flex-1 min-w-80"
        >
          <img 
            draggable={false}
            className="my-16 w-80 h-auto rounded-lg shadow-lg mix-blend-luminosity transition-all duration-300 cursor-pointer hover:mix-blend-normal"
            src="/images/chaitanya.jpeg"
            alt="Chaitanya Lohani"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="flex-1 min-w-96 p-12"
        >
          <h3 className="text-gray-800 text-2xl font-semibold mb-4">I&apos;m Chaitanya Lohani</h3>
          <span className="text-sm text-blue-900 font-semibold mt-4">Full Stack Developer</span>

          <p className="text-lg mt-6 font-nunito font-semibold text-gray-700 leading-relaxed">
            I am a Full-Stack developer based in New Delhi, India.
            I am an B.Sc(Prog.) Physical Science undergraduate from Shyam Lal College(University of Delhi).
            I am very passionate about improving my coding skills & developing applications & websites.
            I build WebApps and Websites using MERN Stack.
            Working for myself to improve my skills.
            Love to build Full-Stack clones.
          </p>

          <div className="flex flex-wrap gap-6 font-nunito font-semibold mt-6">
            <div className="flex-1 min-w-48">
              <p className="text-gray-700"><span className="text-blue-600">age:</span> 19</p>
              <p className="text-gray-700"><span className="text-blue-600">phone:</span> +91 8287666486</p>
            </div>
            <div className="flex-1 min-w-48">
              <p className="text-gray-700"><span className="text-blue-600">email:</span> chaitanyalohani175@gmail.com</p>
              <p className="text-gray-700"><span className="text-blue-600">place:</span> Ghaziabad, India - 201005</p>
            </div>
          </div>

          <div className="mt-24">
            <button
              onClick={downloadResume}
              className="px-12 py-6 rounded-lg transition-all duration-300 text-white bg-blue-600 shadow-lg hover:bg-blue-800 font-nunito"
            >
              <span className="font-semibold text-lg tracking-wide">Resume</span>
              <FaChevronRight className="ml-2 text-lg transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;