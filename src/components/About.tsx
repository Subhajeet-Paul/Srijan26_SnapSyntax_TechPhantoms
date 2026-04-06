import React, { useRef } from "react";
import { AboutSequence } from "../components/AboutSequence";

const About: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  return (
    <section
      ref={containerRef}
      className="relative min-h-[300vh] px-6 py-32"
      id="about"
    >
      <div className="sticky top-0 h-screen overflow-hidden flex items-center justify-center">

        {/* Scroll Animated Background */}
        <AboutSequence frameCount={33} containerRef={containerRef} />

        <div className="relative z-10 max-w-6xl w-full">

          {/* Glass Container */}
          <div className="bg-white/10 backdrop-blur-sm border border-white/20 rounded-3xl shadow-xl p-10 md:p-16 flex flex-col md:flex-row items-center gap-12">

            {/* Left - Image */}
            <div className="w-full md:w-1/2 flex justify-center">
              <img
                src="/profile.jpeg"
                alt="Subhajeet Paul"
                className="w-72 h-72 md:w-96 md:h-96 object-cover rounded-2xl shadow-lg transition-transform duration-500 hover:scale-105"
              />
            </div>

            {/* Right - Content */}
            <div className="w-full md:w-1/2 text-white">
              <h2 className="text-4xl md:text-5xl font-bold mb-6 tracking-tight">
                About Me
              </h2>

              <p className="text-blue-200 leading-relaxed mb-6">
                I'm <span className="font-semibold text-white">Subhajeet Paul</span>,
                a Full Stack Developer passionate about building scalable,
                AI-powered web applications and immersive digital experiences.
              </p>

              <p className="text-blue-100 leading-relaxed mb-8 drop-shadow-[0_0_6px_rgba(59,130,246,0.8)]">
                I specialize in React, Node.js, Flutter, and AWS, building scalable and high-performance digital products with intelligent frontend animation systems. Currently, I’m expanding my expertise in AI/ML, developing smart, data-driven solutions that enhance user experiences and product intelligence.
              </p>

              <div className="flex gap-4">
                <button className="px-6 py-3 bg-white text-black rounded-xl font-semibold hover:scale-105 transition duration-300" onClick={() => {
                  const section = document.getElementById("projects");
                  section?.scrollIntoView({ behavior: "smooth" });
                }}>
                  View Projects
                </button>

                <a
                  href="/subhajeetpaulCV.pdf"
                  download="subhajeetpaulCV.pdf"
                  className="px-6 py-3 border border-white/30 rounded-xl hover:bg-white/10 transition duration-300 inline-block text-center"
                >
                  Download CV
                </a>

              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
