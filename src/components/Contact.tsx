import React, { useEffect, useRef } from "react";
import { FaWhatsapp, FaInstagram, FaTelegram, FaGithub, FaLinkedin } from "react-icons/fa";

const Contact: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Set video speed safely (TypeScript compatible)
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.playbackRate = 1.5; // increase speed here
    }
  }, []);

  return (
    <section
      className="relative w-full min-h-screen flex items-center justify-center overflow-hidden"
      id="contact"
    >
      {/* 🔹 Background Video */}
      <video
        ref={videoRef}
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover"
      >
        <source src="/video/contact.mp4" type="video/mp4" />
      </video>

      {/* 🔹 Dark Overlay */}
      <div className="absolute inset-0 bg-black/75" />

      {/* 🔹 Content */}
      <div className="relative z-10 text-center px-6">

        {/* Heading */}
        <h2 className="text-5xl md:text-6xl font-bold text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.9)] mb-8">
          Get In Touch
        </h2>

        {/* Contact Info */}
        <div className="space-y-4 mb-12">
          <p className="text-xl md:text-2xl text-gray-200 font-light drop-shadow-lg">
            📞 +91 7439603231
          </p>
          <p className="text-xl md:text-2xl text-gray-200 font-light drop-shadow-lg">
            ✉️ subhajeetpaul28@gmail.com
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center gap-8 text-3xl md:text-4xl">

          <a
            href="https://wa.me/917439603231"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-green-400 transition duration-300 hover:scale-125"
          >
            <FaWhatsapp />
          </a>

          <a
            href="https://instagram.com/subhajeet650"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-pink-500 transition duration-300 hover:scale-125"
          >
            <FaInstagram />
          </a>

          <a
            href="https://t.me/Luc1fer_365"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-400 transition duration-300 hover:scale-125"
          >
            <FaTelegram />
          </a>

          <a
            href="https://github.com/Subhajeet-Paul"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-gray-400 transition duration-300 hover:scale-125"
          >
            <FaGithub />
          </a>

          <a
            href="https://www.linkedin.com/in/subhajeet-paul-7038b9309/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-white hover:text-blue-500 transition duration-300 hover:scale-125"
          >
            <FaLinkedin />
          </a>

        </div>

      </div>
    </section>
  );
};

export default Contact;
