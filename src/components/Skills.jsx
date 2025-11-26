import React from "react";

const Skills = () => {
  const skills = [
    {
      title: "HTML & CSS",
      desc: "Strong understanding of structure, layout, and responsive styling using modern CSS.",
      icon: "🧱",
    },
    {
      title: "JavaScript",
      desc: "Familiar with writing JS logic, ES6 features, DOM interactions, and API use.",
      icon: "⚡",
    },
    {
      title: "React",
      desc: "Experience creating components, props, state, routing, and modern UI pages.",
      icon: "⚛️",
    },
    {
      title: "Tailwind CSS",
      desc: "Ability to build beautiful, responsive, and fast UI using utility-first CSS.",
      icon: "🎨",
    },
    {
      title: "Git & GitHub",
      desc: "Version control for project management and collaboration.",
      icon: "📂",
    },
    {
      title: "UI Design Basics",
      desc: "Understanding of colors, spacing, typography, and clean layout creation.",
      icon: "✨",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-10 py-20">

      {/* Title */}
      <h1 className="text-4xl md:text-5xl font-bold text-red-500 text-center mb-14">
        My Skills
      </h1>

      {/* Grid */}
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">

        {skills.map((skill, index) => (
          <div
            key={index}
            className="relative bg-gray-900/40 border border-gray-800 p-7 rounded-2xl shadow-lg 
            hover:shadow-red-600/30 hover:-translate-y-2 transition-all duration-300 
            overflow-hidden group"
          >
            {/* Subtle animated border glow */}
            <div className="absolute inset-0 border-2 border-red-600/20 rounded-2xl opacity-0 group-hover:opacity-100 blur-md transition-all duration-500"></div>

            {/* Icon */}
            <div className="text-4xl mb-4">{skill.icon}</div>

            {/* Title */}
            <h2 className="text-2xl font-semibold text-red-400 mb-3">
              {skill.title}
            </h2>

            {/* Description */}
            <p className="text-gray-300 leading-relaxed">{skill.desc}</p>
          </div>
        ))}

      </div>
    </div>
  );
};

export default Skills;
