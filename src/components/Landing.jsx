import React from "react";
import { Link } from "react-router-dom";
import myimage from '../assets/nighil.jpg'
import shibu from '../assets/resume.pdf'


const Landing = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white flex flex-col overflow-hidden">

     
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-20 left-20 w-80 h-80 bg-red-600/20 blur-3xl rounded-full"></div>
        <div className="absolute bottom-20 right-20 w-72 h-72 bg-red-500/20 blur-3xl rounded-full"></div>
      </div>

    
      <nav className="relative z-10 flex justify-between items-center px-10 py-7">
        <h1 className="text-3xl font-extrabold tracking-wider bg-gradient-to-r from-red-400 to-red-600 text-transparent bg-clip-text">
          NIGHIL RAJ M P
        </h1>

        <div className="flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-red-500 transition">Home</Link>
          <Link to="/about" className="hover:text-red-500 transition">About</Link>
          <Link to="/skill" className="hover:text-red-500 transition">Skills</Link>
          <Link to="/project" className="hover:text-red-500 transition">Projects</Link>
          <Link to="/contact" className="hover:text-red-500 transition">Contact</Link>
        </div>
      </nav>

      {/* HERO SECTION */}
      <main className="relative z-10 flex flex-col md:flex-row items-center justify-center px-10 gap-16 flex-grow">
        
        {/* Left Text */}
        <div className="md:w-1/2 text-center md:text-left">
          <p className="text-gray-300 text-lg mb-2 tracking-wide">
            HELLO! I AM
          </p>
          <h1 className="text-5xl md:text-6xl font-extrabold text-red-500 mb-3">
            Nighil Raj M P
          </h1>
          <h2 className="text-3xl font-medium text-gray-200 mb-6">
            Full Stack Web Developer
          </h2>

          <p className="text-gray-300 max-w-md mb-8 leading-relaxed">
            I am a passionate fresher developer skilled in building modern,
            responsive and visually appealing websites and applications.
          </p>

          <div className="flex gap-5 justify-center md:justify-start">
            <button className="bg-red-600 hover:bg-red-700 px-6 py-2 rounded-lg font-medium transition">
              <Link to={shibu}>Resume</Link>
            </button>

            <button className="border border-red-500 text-red-500 hover:bg-red-600 hover:text-white px-6 py-2 rounded-lg font-medium transition">
              <Link to="/contact">Contact</Link>
            </button>
          </div>
        </div>

        
        <div className="md:w-1/2 flex justify-center">
          <div className="w-72 h-72 rounded-full overflow-hidden border-4 border-red-500 shadow-[0_0_25px_5px_rgba(255,0,0,0.4)] hover:scale-105 transition duration-500">
            <img src={myimage} alt="Profile" className="w-full h-full object-cover" />
          </div>
        </div>
      </main>

    </div>
  );
};

export default Landing;
