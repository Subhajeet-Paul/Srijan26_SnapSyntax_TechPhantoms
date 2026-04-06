import { useRef } from 'react';
import { motion } from 'framer-motion';
import { HeroSequence } from '../components/HeroSequence';

export const Hero: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);

    return (
        <section
            ref={containerRef}
            className="relative h-[300vh] bg-primary"
            id="home"
        >
            <div className="sticky top-0 h-screen overflow-hidden">

                {/* Background Animation */}
                <HeroSequence frameCount={160} containerRef={containerRef} />

                {/* Dark Overlay for Better Text Visibility */}
                <div className="absolute inset-0 bg-black/40 z-5" />

                {/* Content */}
                <div className="absolute inset-0 z-10 flex flex-col justify-center items-center pointer-events-none">

                    <motion.div
                        initial={{ opacity: 0, y: 60 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: 0.5 }}
                        className="text-center px-6"
                    >
                        {/* Subtitle */}
                        <h2 className="text-accent text-base md:text-lg font-mono tracking-[0.3em] mb-6 uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]">
                            Full Stack Developer | Flutter Developer
                        </h2>

                        {/* Main Heading */}
                        <h1 className="text-6xl md:text-8xl lg:text-[110px] font-display font-bold text-white mb-8 leading-tight drop-shadow-[0_8px_25px_rgba(0,0,0,0.9)]">
                            Building <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gray-200 to-gray-500">
                                Intelligent <br /> Experiences
                            </span>
                        </h1>

                        {/* Description */}
                        <p className="max-w-2xl mx-auto text-gray-300 text-xl md:text-2xl font-light mb-10 drop-shadow-[0_4px_15px_rgba(0,0,0,0.8)]">
                            Crafting scalable web applications and high-performance mobile apps
                            where innovation meets real-world impact.
                        </p>
                    </motion.div>

                </div>

                {/* Scroll Indicator */}
                <motion.div
                    className="absolute bottom-12 left-1/2 -translate-x-1/2 z-20 text-white flex flex-col items-center gap-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 2, duration: 1 }}
                >
                    <span className="text-xs uppercase tracking-[0.3em] text-gray-400 drop-shadow-lg">
                        Scroll to Explore
                    </span>
                    <div className="w-[2px] h-16 bg-gradient-to-b from-accent to-transparent" />
                </motion.div>

            </div>
        </section>
    );
};
