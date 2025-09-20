'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import { FaUser, FaEnvelope, FaPhoneAlt, FaCommentDots, FaPaperPlane } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

  const [alert, setAlert] = useState<{ show: boolean; message: string; type: 'success' | 'error' }>({
    show: false,
    message: '',
    type: 'success'
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        setAlert({
          show: true,
          message: 'Form submitted successfully!',
          type: 'success'
        });
        setFormData({ name: '', email: '', phone: '', message: '' });
      } else {
        setAlert({
          show: true,
          message: 'Form submission failed. Please try again.',
          type: 'error'
        });
      }
    } catch {
      setAlert({
        show: true,
        message: 'An error occurred. Please try again later.',
        type: 'error'
      });
    }

    // Auto-hide alert after 3 seconds
    setTimeout(() => {
      setAlert({ show: false, message: '', type: 'success' });
    }, 3000);
  };

  return (
    <section id="contact" className="bg-blue-50 min-h-60vh py-20">
      <motion.h2 
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        viewport={{ once: true }}
        className="text-4xl text-gray-800 font-extrabold text-center mb-16"
      >
        <i className="fas fa-headset mr-4"></i> Get in <span className="text-purple-600">Touch</span>
      </motion.h2>

      <div className="max-w-6xl w-full bg-white rounded-2xl mx-20 my-8 shadow-lg">
        <div className="flex items-center justify-between p-10">
          <div className="max-w-3/5 ml-16 hidden lg:block">
            <img 
              draggable={false}
              src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfP20Q2LrRUDtzInVt3OMnvGrOfgGfswhNog&s"
              alt="Contact"
              className="w-full h-96 relative"
            />
          </div>
          
          <form onSubmit={handleSubmit} className="w-full lg:w-2/5 mr-14">
            <div className="flex flex-col justify-center">
              <div className="h-12 flex relative m-4 w-full">
                <FaUser className="absolute top-1/2 left-5 text-gray-600 text-lg transform -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  name="name"
                  placeholder="Name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full h-full outline-none px-4 pl-12 text-base font-poppins rounded border border-gray-600 bg-blue-50 focus:pl-11 focus:border-2 focus:border-purple-600"
                />
              </div>
              
              <div className="h-12 flex relative m-4 w-full">
                <FaEnvelope className="absolute top-1/2 left-5 text-gray-600 text-lg transform -translate-y-1/2 pointer-events-none" />
                <input
                  type="email"
                  name="email"
                  placeholder="Email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full h-full outline-none px-4 pl-12 text-base font-poppins rounded border border-gray-600 bg-blue-50 focus:pl-11 focus:border-2 focus:border-purple-600"
                />
              </div>
              
              <div className="h-12 flex relative m-4 w-full">
                <FaPhoneAlt className="absolute top-1/2 left-5 text-gray-600 text-lg transform -translate-y-1/2 pointer-events-none" />
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full h-full outline-none px-4 pl-12 text-base font-poppins rounded border border-gray-600 bg-blue-50 focus:pl-11 focus:border-2 focus:border-purple-600"
                />
              </div>
              
              <div className="relative m-4 w-full">
                <FaCommentDots className="absolute top-6 text-gray-600 text-xl left-4" />
                <textarea
                  name="message"
                  placeholder="Message"
                  required
                  value={formData.message}
                  onChange={handleInputChange}
                  className="w-full min-h-32 max-h-56 max-w-full min-w-full outline-none px-5 pt-3 pl-12 text-base font-poppins rounded border border-gray-600 bg-blue-50 focus:pl-11 focus:border-2 focus:border-purple-600 resize-none"
                />
              </div>
              
              <div className="flex float-right flex-row-reverse">
                <button
                  type="submit"
                  className="text-white border-none outline-none text-lg cursor-pointer rounded px-6 py-3 bg-blue-600 shadow-lg transition-all duration-300 font-nunito hover:bg-purple-600"
                >
                  Submit <FaPaperPlane className="inline relative top-1 left-1 text-lg transition-all duration-300 text-white group-hover:left-2" />
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Alert Box */}
      {alert.show && (
        <div className={`fixed top-5 right-5 p-4 rounded text-white font-arial z-50 shadow-lg ${
          alert.type === 'success' ? 'bg-green-500' : 'bg-red-500'
        }`}>
          <span>{alert.message}</span>
          <span 
            className="ml-2 text-white font-bold cursor-pointer hover:text-gray-200"
            onClick={() => setAlert({ show: false, message: '', type: 'success' })}
          >
            ×
          </span>
        </div>
      )}
    </section>
  );
};

export default Contact;