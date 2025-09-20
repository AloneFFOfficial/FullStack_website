'use client';

import { motion } from 'framer-motion';
import { FaChevronCircleRight, FaPhone, FaEnvelope, FaMapMarkedAlt, FaLinkedin, FaGithub, FaTwitter, FaTelegramPlane, FaHeart, FaAngleUp } from 'react-icons/fa';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="min-h-auto pt-0 bg-gray-900">
      <section className="py-20">
        <div className="flex justify-center flex-wrap">
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="flex-1 min-w-64 m-10"
          >
            <h3 className="text-2xl text-white pb-4 font-normal">Chaitanya&apos;s Portfolio</h3>
            <p className="text-lg text-gray-300 py-3">
              Thank you for visiting my personal portfolio website. Connect with me over socials. <br /> <br /> 
              Keep Rising 🚀. Connect with me over live chat!
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex-1 min-w-64 m-10"
          >
            <h3 className="text-2xl text-white pb-4 font-normal">quick links</h3>
            <a 
              onClick={() => scrollToSection('home')}
              className="text-lg text-gray-200 py-1 block hover:text-yellow-400 cursor-pointer"
            >
              <FaChevronCircleRight className="inline mr-2" /> home
            </a>
            <a 
              onClick={() => scrollToSection('about')}
              className="text-lg text-gray-200 py-1 block hover:text-yellow-400 cursor-pointer"
            >
              <FaChevronCircleRight className="inline mr-2" /> about
            </a>
            <a 
              onClick={() => scrollToSection('skills')}
              className="text-lg text-gray-200 py-1 block hover:text-yellow-400 cursor-pointer"
            >
              <FaChevronCircleRight className="inline mr-2" /> skills
            </a>
            <a 
              onClick={() => scrollToSection('education')}
              className="text-lg text-gray-200 py-1 block hover:text-yellow-400 cursor-pointer"
            >
              <FaChevronCircleRight className="inline mr-2" /> education
            </a>
            <a 
              onClick={() => scrollToSection('work')}
              className="text-lg text-gray-200 py-1 block hover:text-yellow-400 cursor-pointer"
            >
              <FaChevronCircleRight className="inline mr-2" /> work
            </a>
            <a 
              onClick={() => scrollToSection('experience')}
              className="text-lg text-gray-200 py-1 block hover:text-yellow-400 cursor-pointer"
            >
              <FaChevronCircleRight className="inline mr-2" /> experience
            </a>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            viewport={{ once: true }}
            className="flex-1 min-w-64 m-10"
          >
            <h3 className="text-2xl text-white pb-4 font-normal">contact info</h3>
            <p className="text-lg text-gray-300 py-1">
              <FaPhone className="inline mr-4 text-yellow-400" />+91 8287666486
            </p>
            <p className="text-lg text-gray-300 py-1">
              <FaEnvelope className="inline mr-4 text-yellow-400" />chaitanyalohani175@gmail.com
            </p>
            <p className="text-lg text-gray-300 py-1">
              <FaMapMarkedAlt className="inline mr-4 text-yellow-400" />New Delhi, India-201005
            </p>
            
            <div className="flex flex-wrap py-4">
              <a 
                href="https://www.linkedin.com/in/Chaitanya-lohani" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-16 w-16 p-4 text-center rounded-full text-lg mr-4 transition-all duration-200 bg-gray-200 text-blue-900 hover:bg-transparent hover:scale-95 hover:border hover:border-gray-400 hover:text-yellow-400"
                aria-label="LinkedIn"
              >
                <FaLinkedin />
              </a>
              <a 
                href="https://github.com/AloneFFOfficial" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-16 w-16 p-4 text-center rounded-full text-lg mr-4 transition-all duration-200 bg-gray-200 text-blue-900 hover:bg-transparent hover:scale-95 hover:border hover:border-gray-400 hover:text-yellow-400"
                aria-label="GitHub"
              >
                <FaGithub />
              </a>
              <a 
                href="mailto:chaitanyalohani175@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-16 w-16 p-4 text-center rounded-full text-lg mr-4 transition-all duration-200 bg-gray-200 text-blue-900 hover:bg-transparent hover:scale-95 hover:border hover:border-gray-400 hover:text-yellow-400"
                aria-label="Mail"
              >
                <FaEnvelope />
              </a>
              <a 
                href="https://x.com/CLohani31061?t=-zHtIKePS8RpxwpLBjKHPg&s=08" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-16 w-16 p-4 text-center rounded-full text-lg mr-4 transition-all duration-200 bg-gray-200 text-blue-900 hover:bg-transparent hover:scale-95 hover:border hover:border-gray-400 hover:text-yellow-400"
                aria-label="Twitter"
              >
                <FaTwitter />
              </a>
              <a 
                href="https://t.me/ChaitanyaLohani" 
                target="_blank" 
                rel="noopener noreferrer"
                className="h-16 w-16 p-4 text-center rounded-full text-lg mr-4 transition-all duration-200 bg-gray-200 text-blue-900 hover:bg-transparent hover:scale-95 hover:border hover:border-gray-400 hover:text-yellow-400"
                aria-label="Telegram"
              >
                <FaTelegramPlane />
              </a>
            </div>
          </motion.div>
        </div>

        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="py-4 text-center text-lg font-nunito font-semibold text-white border-t border-white border-opacity-30"
        >
          Designed with <FaHeart className="inline text-red-500 mx-1" /> by{' '}
          <a 
            href="https://www.linkedin.com/in/Chaitanya-lohani" 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-yellow-400 hover:text-yellow-300"
          >
            Chaitanya Lohani
          </a>
        </motion.h1>
      </section>

      {/* Scroll to top button */}
      <motion.button
        onClick={scrollToTop}
        className="scroll-top"
        id="scroll-top"
        aria-label="ScrollTop"
      >
        <FaAngleUp />
      </motion.button>
    </footer>
  );
};

export default Footer;