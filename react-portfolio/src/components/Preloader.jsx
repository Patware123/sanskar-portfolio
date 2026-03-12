import React, { useState, useEffect } from 'react';

const Preloader = ({ onComplete }) => {
    const [progress, setProgress] = useState(0);
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
            setProgress((prev) => {
                const nextProgress = prev + Math.floor(Math.random() * 20) + 10;
                if (nextProgress >= 100) {
                    clearInterval(interval);
                    setTimeout(() => {
                        setIsVisible(false);
                        setTimeout(() => onComplete(), 500); // Wait for fade out
                    }, 500);
                    return 100;
                }
                return nextProgress;
            });
        }, 150);

        return () => clearInterval(interval);
    }, [onComplete]);

    if (!isVisible && progress === 100) return null;

    return (
        <div className="loader-wrapper" style={{ opacity: isVisible ? 1 : 0, visibility: isVisible ? 'visible' : 'hidden' }}>
            <div className="loader-content">
                <span className="loader-brackets">{'{'}</span>
                <span className="loader-text">Loading</span>
                <span className="loader-dot">.</span>
                <span className="loader-dot">.</span>
                <span className="loader-dot">.</span>
                <span className="loader-brackets">{'}'}</span>
            </div>
            <div className="loader-bar">
                <div className="loader-progress" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
};

export default Preloader;
