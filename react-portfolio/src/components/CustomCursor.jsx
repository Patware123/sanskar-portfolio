import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
    const [position, setPosition] = useState({ x: -100, y: -100 });
    const [isHovering, setIsHovering] = useState(false);
    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        // Only enable on non-mobile devices
        if (window.innerWidth <= 768) {
            setIsMobile(true);
            return;
        }

        const handleMouseMove = (e) => {
            setPosition({ x: e.clientX, y: e.clientY });
        };

        const handleMouseOver = (e) => {
            const target = e.target;
            if (
                target.tagName.toLowerCase() === 'a' ||
                target.tagName.toLowerCase() === 'button' ||
                target.closest('a') ||
                target.closest('button') ||
                target.closest('.project-card') ||
                target.closest('.skill-card')
            ) {
                setIsHovering(true);
            } else {
                setIsHovering(false);
            }
        };

        window.addEventListener('mousemove', handleMouseMove);
        document.addEventListener('mouseover', handleMouseOver);

        return () => {
            window.removeEventListener('mousemove', handleMouseMove);
            document.removeEventListener('mouseover', handleMouseOver);
        };
    }, []);

    if (isMobile) return null;

    return (
        <>
            <div
                className={`cursor-dot`}
                style={{ left: `${position.x}px`, top: `${position.y}px` }}
            />
            <div
                className={`cursor-outline ${isHovering ? 'cursor-hover' : ''}`}
                style={{
                    left: `${position.x}px`,
                    top: `${position.y}px`,
                    transition: 'left 0.1s ease-out, top 0.1s ease-out, width 0.2s, height 0.2s, background-color 0.2s'
                }}
            />
        </>
    );
};

export default CustomCursor;
