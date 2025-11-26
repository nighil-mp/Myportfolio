import React from "react";
import { FaFacebookF, FaLinkedinIn, FaGithub } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-gray-300 py-10 mt-20">

      <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-3 gap-10">

        {/* Logo & Info */}
        <div>
          <h2 className="text-2xl font-bold text-red-500 mb-3">Nighil Raj MP</h2>
          <p className="text-gray-400 leading-relaxed">
            A passionate Web Developer creating clean, modern, and responsive websites.
          </p>
        </div>

        {/* Navigation */}
        <div>
          <h3 className="text-lg font-semibold text-red-400 mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-red-500 transition">Home</Link></li>
            <li><Link to="/about" className="hover:text-red-500 transition">About</Link></li>
            <li><Link to="/skill" className="hover:text-red-500 transition">Skills</Link></li>
            <li><Link to="/project" className="hover:text-red-500 transition">Projects</Link></li>
            <li><Link to="/contact" className="hover:text-red-500 transition">Contact</Link></li>
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="text-lg font-semibold text-red-400 mb-4">Follow Me</h3>
          <div className="flex gap-4">
            <a href="https://www.linkedin.com/in/nighil-raj-m-p/"  className="w-10 h-10 flex justify-center items-center rounded-full bg-gray-800 hover:bg-red-600 hover:text-white transition text-lg">
              <FaLinkedinIn />
            </a>
            <a href="https://github.com/nighil-mp"  className="w-10 h-10 flex justify-center items-center rounded-full bg-gray-800 hover:bg-red-600 hover:text-white transition text-lg">
              <FaGithub />
            </a>
          </div>
        </div>

      </div>

      {/* Bottom Text */}
      <div className="border-t border-gray-700 text-center mt-10 py-5 text-sm text-gray-500">
        © {new Date().getFullYear()} Nighil Raj. All rights reserved.
      </div>

    </footer>
  );
};

export default Footer;
