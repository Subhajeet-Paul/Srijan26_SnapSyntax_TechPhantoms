import React, { useState } from "react";
import { CertificateSequence } from "../components/CertificateSequence";

const certificates = [
    {
        title: "Programming in Java",
        image: "/certificate/java.jpg",
    },
    {
        title: "Programming in Python",
        image: "/certificate/python.jpg",
    },
    {
        title: "Android App Development",
        image: "/certificate/android.jpg",
    },
    {
        title: "Cyber Security",
        image: "/certificate/cyber.jpg",
    },
    {
        title: "Web Technology Certificate",
        image: "/certificate/web.jpg",
    },
    {
        title: "AI & ML",
        image: "/certificate/aiml.jpg",
    },
];

const Certificates: React.FC = () => {
    const containerRef = React.useRef<HTMLDivElement>(null);
    const [selectedImage, setSelectedImage] = useState<string | null>(null);

    return (
        <section
            ref={containerRef}
            className="relative min-h-[300vh] px-6 py-32"
            id="certificates"
        >
            <div className="sticky top-0 h-screen overflow-hidden flex flex-col justify-center">

                <CertificateSequence frameCount={33} containerRef={containerRef} />

                <div className="relative z-10 max-w-6xl mx-auto w-full">

                    {/* Heading */}
                    <div className="text-center mb-16">
                        <h2 className="text-5xl font-bold text-white drop-shadow-xl">
                            Certifications
                        </h2>
                        <p className="mt-4 text-gray-300">
                            Click a certificate to view it.
                        </p>
                    </div>

                    {/* Certificate Cards */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

                        {certificates.map((cert, index) => (
                            <div
                                key={index}
                                onClick={() => setSelectedImage(cert.image)}
                                className="cursor-pointer bg-black/40 backdrop-blur-md border border-white/10
                                rounded-2xl p-8 shadow-2xl
                                hover:-translate-y-3 hover:bg-black/60
                                transition-all duration-500"
                            >
                                <h3 className="text-xl font-semibold text-white mb-3">
                                    {cert.title}
                                </h3>
                            </div>
                        ))}

                    </div>

                    {/* Image Modal */}
                    {selectedImage && (
                        <div
                            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
                            onClick={() => setSelectedImage(null)}
                        >
                            <img
                                src={selectedImage}
                                alt="Certificate"
                                className="max-w-[90%] max-h-[90%] rounded-xl shadow-2xl"
                            />
                        </div>
                    )}

                </div>
            </div>
        </section>
    );
};

export default Certificates;
