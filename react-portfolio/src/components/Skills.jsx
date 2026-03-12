import React, { useEffect, useRef } from 'react';
import { portfolioData } from '../data/portfolioData';

const Skills = () => {
    const skillsRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const bar = entry.target;
                    const targetProgress = bar.getAttribute('data-progress');
                    bar.style.width = `${targetProgress}%`;
                    observer.unobserve(bar);
                }
            });
        }, { threshold: 0.5 });

        const bars = skillsRef.current?.querySelectorAll('.skill-progress-fill') || [];
        bars.forEach(bar => observer.observe(bar));

        return () => {
            bars.forEach(bar => observer.unobserve(bar));
        };
    }, []);

    return (
        <section id="skills" className="skills-section section-padding stagger-reveal">
            <div className="container" ref={skillsRef}>
                <div className="section-heading text-center">
                    <h2 className="section-title">My <span className="highlight">Skills</span></h2>
                    <p className="section-subtitle">Technologies and tools I work with</p>
                </div>

                <div className="skills-container stagger-reveal-cards">
                    {portfolioData.skills.map((skill, index) => (
                        <div className="skill-card" key={index}>
                            <div className="skill-icon">
                                <i className={skill.iconClass}></i>
                            </div>
                            <h4 className="skill-name">{skill.name}</h4>
                            <div className="skill-progress-bg">
                                <div className="skill-progress-fill" data-progress={skill.progress} style={{ width: 0 }}></div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
