import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { portfolioData } from '../data/portfolioData';

const Hero = () => {
    const containerRef = useRef(null);

    useEffect(() => {
        // Initial entrance animations via GSAP
        const ctx = gsap.context(() => {
            const tl = gsap.timeline();

            tl.to('.reveal-text', {
                y: 0,
                opacity: 1,
                duration: 0.8,
                stagger: 0.2,
                ease: 'power3.out'
            })
                .to('.reveal-scale', {
                    scale: 1,
                    opacity: 1,
                    duration: 1,
                    ease: 'back.out(1.7)'
                }, '-=0.5');
        }, containerRef);

        return () => ctx.revert();
    }, []);

    return (
        <section id="home" className="hero-section" ref={containerRef}>
            <div className="hero-background">
                <div className="blob blob-1"></div>
                <div className="blob blob-2"></div>
                <div className="blob blob-3"></div>
            </div>

            <div className="hero-content container">
                <div className="hero-text-wrapper">
                    <p className="greeting reveal-text">Hello, I'm</p>
                    <h1 className="hero-title reveal-text">{portfolioData.personal.name}</h1>
                    <h2 className="hero-subtitle reveal-text">{portfolioData.personal.role}</h2>
                    <p className="hero-tagline reveal-text">
                        {portfolioData.personal.objective}
                    </p>

                    <div className="hero-cta reveal-text">
                        <a href="#projects" className="btn btn-primary">
                            <span>View Projects</span>
                            <i className="fa-solid fa-arrow-right"></i>
                        </a>
                        <a href="#contact" className="btn btn-secondary">
                            <span>Contact Me</span>
                            <i className="fa-solid fa-envelope"></i>
                        </a>
                    </div>
                </div>

                <div className="hero-visual reveal-scale" style={{ width: '100%', maxWidth: '600px', margin: '0 auto' }}>
                    <div className="hero-image-container">
                        <div className="code-window">
                            <div className="window-header">
                                <span className="dot hide"></span>
                                <span className="dot minimize"></span>
                                <span className="dot maximize"></span>
                            </div>
                            <div className="window-body">
                                <pre><code><span className="keyword">const</span> <span className="variable">developer</span> = {JSON.stringify(portfolioData.personal, null, 4)};

                                    <span className="variable">developer</span>.<span className="method">innovate</span>();</code></pre>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="scroll-indicator">
                <p>Scroll Down</p>
                <div className="mouse">
                    <div className="wheel"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
