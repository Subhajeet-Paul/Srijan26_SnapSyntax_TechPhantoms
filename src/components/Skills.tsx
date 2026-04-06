import React from "react";
import { SkillsSequence } from "./SkillsSequence";

const skills = [
  "React",
  "Flutter",
  "Node.js",
  "Express",
  "MongoDB",
  "Python",
  "AI / ML",
  "Tailwind CSS",
  "AWS",
  "Git & GitHub",
];

const Skills: React.FC = () => {
  const containerRef = React.useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[300vh] px-6 py-32"
      id="skills"
    >
      {/* Sticky Animation Area */}
      <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

        {/* Scroll Animated Background */}
        <SkillsSequence frameCount={33} containerRef={containerRef} />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto w-full">

          {/* Heading */}
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold text-white drop-shadow-lg">
              My Skills
            </h2>
            <p className="mt-4 text-blue-100">
              Technologies and tools I use to build powerful digital experiences.
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">

            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-black/40 backdrop-blur-sm border border-white/10 
                           rounded-2xl p-6 text-center shadow-lg
                           hover:-translate-y-3 hover:bg-black/60
                           transition-all duration-500"
              >
                <h3 className="text-lg font-semibold text-white tracking-wide">
                  {skill}
                </h3>
              </div>
            ))}

          </div>

        </div>
      </div>
    </section>
  );
};

export default Skills;
