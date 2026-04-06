import React from "react";
import { ProjectSequence } from "../components/ProjectSequence";

const projects = [
    {
        title: "Netflix UI Clone",
        description: "Frontend Netflix inspired UI clone with modern responsive design.",
        link: "https://github.com/Subhajeet-Paul/netflix-UI",
    },
    {
        title: "Find Job (MERN Stack Web Application)",
        description: "Full-stack job portal built using MongoDB, Express, React and Node.js.",
        link: "https://github.com/Subhajeet-Paul/job-portal",
    },
    {
        title: "CMS Dashboard (Next.js)",
        description: "Modern content management system dashboard built with Next.js.",
        link: "https://github.com/yourusername/cms-dashboard",
    },
    {
        title: "Premography Creation (AWS Integrated Web App)",
        description: "Cloud-integrated web application using AWS services.",
        link: "https://github.com/Subhajeet-Paul/premography",
    },
    {
        title: "Makeup App (Flutter)",
        description: "Cross-platform beauty and makeup mobile application built with Flutter.",
        link: "https://github.com/yourusername/makeup-app",
    },
    {
        title: "Weather App (Android)",
        description: "Android weather forecasting app with real-time API integration.",
        link: "https://github.com/Subhajeet-Paul/weather_app",
    },
    {
        title: "Movie Recommendation System",
        description: "AI-based movie recommendation system using machine learning.",
        link: "https://github.com/Subhajeet-Paul/movie-recommendation",
    },
    {
        title: "Scan2CSV",
        description: "Document scanner application that extracts structured data into CSV format.",
        link: "https://github.com/Subhajeet-Paul/scan2csv",
    },
];

const Projects: React.FC = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);

    return (
        <section ref={containerRef} className="relative min-h-[300vh] px-6 py-32" id="projects">
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

                <ProjectSequence frameCount={35} containerRef={containerRef} />

                <div className="relative z-10 max-w-6xl mx-auto w-full">

                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-white">
                            My Projects
                        </h2>
                        <p className="mt-4 text-blue-200">
                            A showcase of systems and applications I've built.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {projects.map((project, index) => (
                            <a
                                key={index}
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group bg-black/40 backdrop-blur-sm border border-white/10 
                                rounded-2xl p-8 transition-all duration-500
                                hover:-translate-y-3 hover:bg-black/60 hover:shadow-2xl"
                            >
                                <h3 className="text-2xl font-semibold text-white mb-4 group-hover:text-blue-300 transition">
                                    {project.title}
                                </h3>
                                <p className="text-blue-200 text-sm leading-relaxed">
                                    {project.description}
                                </p>
                            </a>
                        ))}
                    </div>

                </div>
            </div>
        </section>
    );
};

export default Projects;
