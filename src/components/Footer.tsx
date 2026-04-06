

export const Footer: React.FC = () => {
    return (
        <footer className="bg-secondary/30 border-t border-white/5 py-12 relative overflow-hidden">
            {/* Decorative Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-1 bg-accent/50 blur-[50px] rounded-full" />

            <div className="max-w-7xl mx-auto px-6 flex flex-col items-center gap-6">
                <h3 className="text-2xl font-display font-bold">Let's Build the Future</h3>

                <p className="text-sm text-gray-500 mt-4">
                    © {new Date().getFullYear()} Subhajeet Paul. All rights reserved.
                </p>
            </div>
        </footer>
    );
};
