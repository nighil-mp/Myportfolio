import React from "react";
import { motion } from "framer-motion";
import image from '../assets/nighil.jpg'

const About = () => {
  const skills = [
    "React.js",
    "Tailwind CSS",
    "JavaScript",
    "HTML & CSS",
    "API Handling",
    "UI/UX Design",
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 md:px-20 py-20 flex flex-col items-center">
      
      
      <motion.h1
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-4xl md:text-6xl font-extrabold text-red-500 text-center mb-16 tracking-widest"
      >
        About Me
      </motion.h1>

   
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8 }}
        className="max-w-6xl w-full flex flex-col lg:flex-row bg-gray-900/40 backdrop-blur-lg p-10 rounded-3xl shadow-2xl border border-gray-800 gap-10"
      >

       
        <div className="flex flex-col items-center lg:items-start lg:w-1/3">
          <div className="w-48 h-48 rounded-full overflow-hidden mb-6 shadow-xl hover:scale-105 transition-transform duration-500">
            <img
              src={image} 
              alt="Nighil Raj"
              className="w-full h-full object-cover"
            />
          </div>
          <h2 className="text-2xl md:text-3xl text-red-400 font-semibold mb-4">Nighil Raj M P</h2>
          <p className="text-gray-300 text-center lg:text-left">
            Fresher Web Developer passionate about creating modern, responsive websites with smooth user experiences.
          </p>

        
          <div className="flex flex-wrap gap-3 mt-6 justify-center lg:justify-start">
            {skills.map((skill, index) => (
              <span
                key={index}
                className="bg-red-500/30 text-red-400 px-4 py-2 rounded-full text-sm font-medium hover:bg-red-500/50 transition duration-300 cursor-default"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>

        
        <div className="lg:w-2/3 flex flex-col justify-center">
          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            Hello! I’m <span className="text-red-400 font-medium">Nighil Raj M P</span>, a passionate fresher Web Developer dedicated to building clean, modern, and visually appealing websites and applications.
          </p>

          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            My goal is to turn creative web design ideas into real working digital experiences that feel <span className="text-red-400 font-medium">smooth, professional, and user-friendly</span>. I focus on writing clean, responsive front-end code with attention to detail.
          </p>

          <p className="text-gray-300 leading-relaxed text-lg mb-6">
            I am constantly learning new technologies and frameworks to stay updated with the latest developments in the modern web world.
          </p>

          {/* Highlights */}
          <h3 className="text-2xl md:text-3xl text-red-400 font-semibold mb-4 border-l-4 border-red-500 pl-4">
            What I Can Do
          </h3>
          <ul className="list-disc pl-6 text-gray-300 space-y-3 mb-6">
            <li className="hover:text-red-400 transition-colors duration-300">Responsive and modern UI development</li>
            <li className="hover:text-red-400 transition-colors duration-300">Frontend development with React</li>
            <li className="hover:text-red-400 transition-colors duration-300">Building clean and reusable components</li>
            <li className="hover:text-red-400 transition-colors duration-300">Web animations and interaction design</li>
            <li className="hover:text-red-400 transition-colors duration-300">Basic backend concepts and API handling</li>
          </ul>

          {/* Education */}
          <h3 className="text-2xl md:text-3xl text-red-400 font-semibold mb-2 border-l-4 border-red-500 pl-4">
            Education
          </h3>
          <p className="text-gray-300 leading-relaxed text-lg">
            Bachelor’s of Science in Computer Science
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default About;
