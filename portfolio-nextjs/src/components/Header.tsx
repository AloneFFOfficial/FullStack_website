'use client';

import { useState, useEffect } from 'react';
import { FaBars, FaTimes } from 'react-icons/fa';
import Link from 'next/link';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'skills', 'education', 'work', 'experience', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-10 py-6 h-16 bg-white shadow-lg">
      <Link href="/" className="text-2xl font-bold text-gray-800 no-underline hover:text-orange-500">
        <i className="fab fa-node-js mr-2"></i>Chaitanya
      </Link>

      <div 
        className="text-3xl cursor-pointer text-purple-800 md:hidden"
        onClick={() => setIsMenuOpen(!isMenuOpen)}
      >
        {isMenuOpen ? <FaTimes /> : <FaBars />}
      </div>

      <nav className={`navbar ${isMenuOpen ? 'nav-toggle' : ''}`}>
        <ul className="flex justify-center items-center list-none">
          <li className="ml-10">
            <a 
              className={`text-lg text-gray-800 font-semibold no-underline tracking-wide transition-all duration-200 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 hover:pb-2 ${
                activeSection === 'home' ? 'text-blue-600 border-b-2 border-blue-600 pb-2' : ''
              }`}
              onClick={() => scrollToSection('home')}
            >
              Home
            </a>
          </li>
          <li className="ml-10">
            <a 
              className={`text-lg text-gray-800 font-semibold no-underline tracking-wide transition-all duration-200 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 hover:pb-2 ${
                activeSection === 'about' ? 'text-blue-600 border-b-2 border-blue-600 pb-2' : ''
              }`}
              onClick={() => scrollToSection('about')}
            >
              About
            </a>
          </li>
          <li className="ml-10">
            <a 
              className={`text-lg text-gray-800 font-semibold no-underline tracking-wide transition-all duration-200 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 hover:pb-2 ${
                activeSection === 'skills' ? 'text-blue-600 border-b-2 border-blue-600 pb-2' : ''
              }`}
              onClick={() => scrollToSection('skills')}
            >
              Skills
            </a>
          </li>
          <li className="ml-10">
            <a 
              className={`text-lg text-gray-800 font-semibold no-underline tracking-wide transition-all duration-200 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 hover:pb-2 ${
                activeSection === 'education' ? 'text-blue-600 border-b-2 border-blue-600 pb-2' : ''
              }`}
              onClick={() => scrollToSection('education')}
            >
              Education
            </a>
          </li>
          <li className="ml-10">
            <a 
              className={`text-lg text-gray-800 font-semibold no-underline tracking-wide transition-all duration-200 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 hover:pb-2 ${
                activeSection === 'work' ? 'text-blue-600 border-b-2 border-blue-600 pb-2' : ''
              }`}
              onClick={() => scrollToSection('work')}
            >
              Work
            </a>
          </li>
          <li className="ml-10">
            <a 
              className={`text-lg text-gray-800 font-semibold no-underline tracking-wide transition-all duration-200 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 hover:pb-2 ${
                activeSection === 'experience' ? 'text-blue-600 border-b-2 border-blue-600 pb-2' : ''
              }`}
              onClick={() => scrollToSection('experience')}
            >
              Experience
            </a>
          </li>
          <li className="ml-10">
            <a 
              className={`text-lg text-gray-800 font-semibold no-underline tracking-wide transition-all duration-200 hover:text-blue-600 hover:border-b-2 hover:border-blue-600 hover:pb-2 ${
                activeSection === 'contact' ? 'text-blue-600 border-b-2 border-blue-600 pb-2' : ''
              }`}
              onClick={() => scrollToSection('contact')}
            >
              Contact
            </a>
          </li>
        </ul>
      </nav>

      <style jsx>{`
        .navbar {
          position: fixed;
          top: 6.5rem;
          right: -120%;
          width: 75%;
          height: 100%;
          text-align: left;
          align-items: flex-start;
          background-color: #0e0f31;
          transition: right 0.3s ease;
        }

        .navbar.nav-toggle {
          right: 0;
        }

        .navbar ul {
          flex-direction: column;
          padding: 1rem;
        }

        .navbar ul li {
          text-align: center;
          width: 100%;
          margin: 1rem 0;
          border-radius: 0.5rem;
          width: 26rem;
        }

        .navbar ul li a {
          display: block;
          padding: 1rem;
          text-align: left;
          color: #fff;
          font-size: 2rem;
        }

        .navbar ul li a.active,
        .navbar ul li a:hover {
          padding: 1rem;
          color: #fff;
          border-radius: 0.5rem;
          border-bottom: 0.5rem solid #011aff;
        }

        @media (min-width: 768px) {
          .navbar {
            position: static;
            background: transparent;
            width: auto;
            height: auto;
          }

          .navbar ul {
            flex-direction: row;
            padding: 0;
          }

          .navbar ul li {
            margin: 0 0 0 2.5rem;
            width: auto;
          }

          .navbar ul li a {
            display: inline;
            padding: 0;
            text-align: center;
            color: #0e2431;
            font-size: 1.57rem;
          }

          .navbar ul li a.active,
          .navbar ul li a:hover {
            padding: 0.5rem 0;
            color: #011aff;
            border-bottom: 0.2rem solid #011aff;
            border-radius: 0;
          }
        }
      `}</style>
    </header>
  );
};

export default Header;