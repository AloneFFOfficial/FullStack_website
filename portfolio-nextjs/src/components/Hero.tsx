'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaArrowCircleDown, FaLinkedin, FaGithub, FaTwitter, FaTelegramPlane, FaInstagram, FaDev } from 'react-icons/fa';

declare global {
  interface Window {
    particlesJS: (elementId: string, config: object) => void;
  }
}

const Hero = () => {
  const particlesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Initialize particles.js if available
    if (typeof window !== 'undefined' && window.particlesJS) {
      window.particlesJS('particles-js', {
        particles: {
          number: { value: 80 },
          color: { value: '#ffffff' },
          shape: { type: 'circle' },
          opacity: { value: 0.5 },
          size: { value: 3 },
          line_linked: {
            enable: true,
            distance: 150,
            color: '#ffffff',
            opacity: 0.4,
            width: 1
          },
          move: {
            enable: true,
            speed: 6,
            direction: 'none',
            random: false,
            straight: false,
            out_mode: 'out',
            bounce: false
          }
        },
        interactivity: {
          detect_on: 'canvas',
          events: {
            onhover: { enable: true, mode: 'repulse' },
            onclick: { enable: true, mode: 'push' },
            resize: true
          }
        },
        retina_detect: true
      });
    }
  }, []);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative flex flex-wrap gap-6 min-h-screen items-center">
      <div id="particles-js" ref={particlesRef} className="absolute top-0 left-0 h-full w-full"></div>
      
      <div className="flex-1 min-w-80 pt-4 z-10">
        <motion.h2 
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-5xl font-extrabold text-blue-900 mb-4"
        >
          Hi There,<br /> I&apos;m Chaitanya <span className="text-orange-500">Lohani</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-2xl text-black font-semibold py-4"
        >
          i am into <span className="text-red-600 typing-text">web development</span>
        </motion.p>
        
        <motion.button
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          onClick={scrollToAbout}
          className="mt-4 relative leading-none px-12 py-6 rounded-full transition-all duration-500 text-white bg-blue-600 shadow-lg hover:bg-blue-800 font-nunito"
        >
          <span className="font-bold text-lg tracking-wide">About Me</span>
          <FaArrowCircleDown className="ml-2 text-xl transition-transform duration-300 group-hover:translate-x-1" />
        </motion.button>
        
        <div className="relative mt-36">
          <ul className="pl-0 mb-0 list-none">
            <li className="inline-block mb-4">
              <a 
                href="https://www.linkedin.com/in/Chaitanya-lohani/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl inline-block leading-11 text-cyan-400 bg-purple-900 w-11 h-11 text-center mr-2 rounded-full transition-all duration-200 hover:text-white hover:bg-blue-600"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
            </li>
            <li className="inline-block mb-4">
              <a 
                href="https://github.com/AloneFFOfficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl inline-block leading-11 text-cyan-400 bg-purple-900 w-11 h-11 text-center mr-2 rounded-full transition-all duration-200 hover:text-white hover:bg-gray-800"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
            </li>
            <li className="inline-block mb-4">
              <a 
                href="https://x.com/CLohani31061?t=-zHtIKePS8RpxwpLBjKHPg&s=08" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl inline-block leading-11 text-cyan-400 bg-purple-900 w-11 h-11 text-center mr-2 rounded-full transition-all duration-200 hover:text-white hover:bg-blue-400"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
            </li>
            <li className="inline-block mb-4">
              <a 
                href="https://t.me/ChaitanyaLohani" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl inline-block leading-11 text-cyan-400 bg-purple-900 w-11 h-11 text-center mr-2 rounded-full transition-all duration-200 hover:text-white hover:bg-blue-500"
                aria-label="Telegram"
              >
                <FaTelegramPlane />
              </a>
            </li>
            <li className="inline-block mb-4">
              <a 
                href="https://www.instagram.com/its_chaitanya_lohani/profilecard/?igsh=YzJoaGUzOGtjY2Rx" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl inline-block leading-11 text-cyan-400 bg-purple-900 w-11 h-11 text-center mr-2 rounded-full transition-all duration-200 hover:text-white hover:bg-pink-500"
                aria-label="Instagram"
              >
                <FaInstagram />
              </a>
            </li>
            <li className="inline-block mb-4">
              <a 
                href="#" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-2xl inline-block leading-11 text-cyan-400 bg-purple-900 w-11 h-11 text-center mr-2 rounded-full transition-all duration-200 hover:text-white hover:bg-gray-800"
                aria-label="Dev"
              >
                <FaDev />
              </a>
            </li>
          </ul>
        </div>
      </div>
      
      <div className="flex-1 min-w-80 z-10">
        <motion.img 
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          draggable={false}
          className="w-3/5 ml-24 rounded-full shadow-lg cursor-pointer hover:shadow-xl transition-shadow duration-300"
          src="/images/3D_Chaitanya.png"
          alt="Chaitanya Lohani"
        />
      </div>
    </section>
  );
};

export default Hero;