import React, { useEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// Import Components
import Preloader from './components/Preloader';
import CustomCursor from './components/CustomCursor';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Contact from './components/Contact';

// Register ScrollTrigger globally
gsap.registerPlugin(ScrollTrigger);

function App() {
    const [appReady, setAppReady] = useState(false);

    useEffect(() => {
        if (appReady) {
            // General Section Reveals
            gsap.utils.toArray('.stagger-reveal').forEach(section => {
                gsap.fromTo(section.children,
                    { y: 50, opacity: 0 },
                    {
                        y: 0,
                        opacity: 1,
                        duration: 0.8,
                        stagger: 0.2,
                        ease: "power2.out",
                        scrollTrigger: {
                            trigger: section,
                            start: "top 80%",
                        }
                    }
                );
            });

            // Skill Cards Stagger
            gsap.fromTo('.stagger-reveal-cards .skill-card',
                { y: 50, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.6,
                    stagger: 0.1,
                    ease: "power2.out",
                    scrollTrigger: {
                        trigger: '.skills-container',
                        start: "top 80%"
                    }
                }
            );

            // Projects Stagger
            gsap.fromTo('.reveal-up',
                { y: 100, opacity: 0 },
                {
                    y: 0,
                    opacity: 1,
                    duration: 0.8,
                    stagger: 0.2,
                    ease: "power3.out",
                    scrollTrigger: {
                        trigger: '.projects-grid',
                        start: "top 85%"
                    }
                }
            );

            // Slide Right Elements
            gsap.utils.toArray('.reveal-slide-right').forEach(el => {
                gsap.fromTo(el,
                    { x: -100, opacity: 0 },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%"
                        }
                    }
                );
            });

            // Slide Left Elements
            gsap.utils.toArray('.reveal-slide-left').forEach(el => {
                gsap.fromTo(el,
                    { x: 100, opacity: 0 },
                    {
                        x: 0,
                        opacity: 1,
                        duration: 1,
                        ease: "power3.out",
                        scrollTrigger: {
                            trigger: el,
                            start: "top 85%"
                        }
                    }
                );
            });

            // Refresh ScrollTrigger after DOM updates
            ScrollTrigger.refresh();
        }
    }, [appReady]);

    return (
        <>
            <CustomCursor />

            {/* 
        The Preloader triggers appReady when it finishes its animation 
        so we don't calculate GSAP offsets while the layout shifts.
      */}
            <Preloader onComplete={() => setAppReady(true)} />

            {/* Main App Content - Only visible/scrollable after loading */}
            <div style={{ opacity: appReady ? 1 : 0, transition: 'opacity 0.5s ease' }}>
                <Navbar />
                <main>
                    <Hero />
                    <About />
                    <Skills />
                    <Projects />
                    <Experience />
                    <Contact />
                </main>
            </div>
        </>
    );
}

export default App;
