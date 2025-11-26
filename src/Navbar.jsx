import React, { useState } from "react";
import { Link } from "react-router-dom";
import { FiMenu, FiX } from "react-icons/fi";

function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-gray-950 text-white shadow-lg fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">

        
        <h1 className="text-2xl font-bold bg-gradient-to-r from-red-400 to-red-600 bg-clip-text text-transparent">
          Nighil
        </h1>

   
        <nav className="hidden md:flex gap-8 text-sm font-medium">
          <Link to="/" className="hover:text-red-500 transition">Home</Link>
          <Link to="/about" className="hover:text-red-500 transition">About</Link>
          <Link to="/project" className="hover:text-red-500 transition">Projects</Link>
          <Link to="/skills" className="hover:text-red-500 transition">Skills</Link>
          <Link to="/contact" className="hover:text-red-500 transition">Contact</Link>
        </nav>

       
        <Link
          to="/contact"
          className="hidden md:block bg-red-600 hover:bg-red-700 px-5 py-2 rounded-full font-medium transition"
        >
          Let's Talk
        </Link>

      
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-2xl"
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
      </div>

 
      {open && (
        <div className="md:hidden bg-gray-900 border-t border-gray-700">
          <nav className="flex flex-col text-center py-4 gap-4">
            <Link onClick={() => setOpen(false)} to="/" className="hover:text-red-500 transition">Home</Link>
            <Link onClick={() => setOpen(false)} to="/about" className="hover:text-red-500 transition">About</Link>
            <Link onClick={() => setOpen(false)} to="/project" className="hover:text-red-500 transition">Projects</Link>
            <Link onClick={() => setOpen(false)} to="/skill" className="hover:text-red-500 transition">Skills</Link>
            <Link onClick={() => setOpen(false)} to="/contact" className="hover:text-red-500 transition">Contact</Link>
          </nav>
        </div>
      )}
    </header>
  );
}

export default Navbar;

