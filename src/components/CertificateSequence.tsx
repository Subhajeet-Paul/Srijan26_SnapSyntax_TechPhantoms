import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface CertificateSequenceProps {
    frameCount?: number;
    containerRef: React.RefObject<HTMLElement | null>;
}

export const CertificateSequence: React.FC<CertificateSequenceProps> = ({
    frameCount = 33,
    containerRef,
}) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

    useEffect(() => {
        let loadedCount = 0;
        const imgArray: HTMLImageElement[] = [];

        const imagePath = (index: number) =>
            `/images5/ezgif-frame-${index.toString().padStart(3, "0")}.jpg`;

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            img.src = imagePath(i);
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) setIsLoaded(true);
            };
            img.onerror = () => {
                console.error(`Failed to load image: ${img.src}`);
                loadedCount++; // Increment anyway to not block the sequence
                if (loadedCount === frameCount) setIsLoaded(true);
            };
            imgArray.push(img);
        }

        setImages(imgArray);
    }, [frameCount]);

    const renderFrame = (index: number) => {
        const canvas = canvasRef.current;
        if (!canvas || !images.length) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        const safeIndex = Math.min(
            Math.max(Math.floor(index) - 1, 0),
            images.length - 1
        );

        const img = images[safeIndex];

        const scale = Math.max(
            canvas.width / img.width,
            canvas.height / img.height
        );

        const x = canvas.width / 2 - (img.width / 2) * scale;
        const y = canvas.height / 2 - (img.height / 2) * scale;

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        ctx.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };

        window.addEventListener("resize", handleResize);
        handleResize();
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useMotionValueEvent(frameIndex, "change", (latest) => {
        if (isLoaded) {
            requestAnimationFrame(() => renderFrame(latest));
        }
    });

    useEffect(() => {
        if (isLoaded) renderFrame(1);
    }, [isLoaded]);

    return (
        <div className="absolute inset-0 -z-10">
            <canvas ref={canvasRef} className="w-full h-full" />
        </div>
    );
};
