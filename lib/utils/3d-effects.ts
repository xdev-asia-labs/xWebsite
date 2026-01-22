import { useEffect, useRef } from 'react';

interface TiltOptions {
    max: number;
    scale: number;
    speed: number;
    glare: boolean;
    maxGlare: number;
}

/**
 * Custom hook for 3D tilt effect on card hover
 */
export function use3DTilt(options: Partial<TiltOptions> = {}) {
    const ref = useRef<HTMLDivElement>(null);

    const settings = {
        max: options.max || 15,
        scale: options.scale || 1.05,
        speed: options.speed || 400,
        glare: options.glare !== undefined ? options.glare : true,
        maxGlare: options.maxGlare || 0.5,
    };

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleMouseMove = (e: MouseEvent) => {
            const rect = element.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const percentX = (x - centerX) / centerX;
            const percentY = (y - centerY) / centerY;

            const tiltX = percentY * settings.max;
            const tiltY = -percentX * settings.max;

            element.style.transform = `
                perspective(1000px)
                rotateX(${tiltX}deg)
                rotateY(${tiltY}deg)
                scale(${settings.scale})
            `;
        };

        const handleMouseLeave = () => {
            element.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)';
        };

        element.addEventListener('mousemove', handleMouseMove);
        element.addEventListener('mouseleave', handleMouseLeave);

        return () => {
            element.removeEventListener('mousemove', handleMouseMove);
            element.removeEventListener('mouseleave', handleMouseLeave);
        };
    }, [settings.max, settings.scale]);

    return ref;
}

/**
 * Custom hook for parallax scroll effect
 */
export function useParallax(speed: number = 0.5) {
    const ref = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const element = ref.current;
        if (!element) return;

        const handleScroll = () => {
            const scrolled = window.scrollY;
            const yPos = -(scrolled * speed);
            element.style.transform = `translateY(${yPos}px)`;
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, [speed]);

    return ref;
}
