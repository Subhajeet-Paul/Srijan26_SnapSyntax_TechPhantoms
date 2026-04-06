import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';

interface HeroSequenceProps {
  frameCount?: number;
  containerRef: React.RefObject<HTMLElement | null>;
}

export const HeroSequence: React.FC<HeroSequenceProps> = ({ frameCount = 160, containerRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Scroll progress for the entire page or a specific container?
  // The user requirement says "Scroll -> Frame mapping".
  // Usually this is done by pinning the hero section.
  // We'll use absolute scroll for simplicity initially, or relative to a wrapper.
  // Given the "Pin hero section briefly" requirement, we might need a sticky container.

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"], // Map scroll of the container
  });

  // Map 0-1 scroll progress to frame index 0-(total-1)
  const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

  // Preload images
  useEffect(() => {
    let loadedCount = 0;
    const imgArray: HTMLImageElement[] = [];
    const imagePath = (index: number) => `/images/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      img.src = imagePath(i);
      img.onload = () => {
        loadedCount++;
        if (loadedCount === frameCount) {
          setIsLoaded(true);
        }
      };
      imgArray.push(img);
    }
    setImages(imgArray);
  }, [frameCount]);

  // Render frame
  const renderFrame = (index: number) => {
    const canvas = canvasRef.current;
    if (!canvas || !images.length) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Ensure index is within bounds (1-indexed based on filenames, but array is 0-indexed)
    const safeIndex = Math.min(Math.max(Math.floor(index) - 1, 0), images.length - 1);
    const img = images[safeIndex];

    if (!img) return;

    // Draw image to cover canvas while maintaining aspect ratio
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const x = (canvas.width / 2) - (img.width / 2) * scale;
    const y = (canvas.height / 2) - (img.height / 2) * scale;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
  };

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Re-render current frame on resize
        // We can't easily get the *current* frame value from motion value in this callback without state
        // But the scroll listener will trigger updates.
      }
    };
    window.addEventListener('resize', handleResize);
    handleResize(); // Init
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Update canvas on scroll
  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (isLoaded) {
      requestAnimationFrame(() => renderFrame(latest));
    }
  });

  // Initial render when loaded
  useEffect(() => {
    if (isLoaded) renderFrame(1);
  }, [isLoaded]);

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <canvas
        ref={canvasRef}
        className="w-full h-full object-cover"
      />

      {/* Loading State */}
      {!isLoaded && (
        <div className="absolute inset-0 flex items-center justify-center bg-primary z-50">
          <div className="w-16 h-16 border-4 border-accent/30 border-t-accent rounded-full animate-spin" />
          <span className="ml-4 font-mono text-accent text-sm">LOADING SYSTEM...</span>
        </div>
      )}
    </div>
  );
};
