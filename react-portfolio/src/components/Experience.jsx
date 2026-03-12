import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Experience = () => {
    return (
        <section id="experience" className="experience-section section-padding stagger-reveal">
            <div className="container">
                <div className="section-heading text-center">
                    <h2 className="section-title">My <span className="highlight">Experience</span></h2>
                    <p className="section-subtitle">The journey so far</p>
                </div>

                <div className="timeline">
                    {portfolioData.experience.map((exp, index) => (
                        <div className={`timeline-item ${index % 2 === 0 ? 'reveal-slide-right' : 'reveal-slide-left'}`} key={index}>
                            <div className="timeline-dot"></div>
                            <div className="timeline-content">
                                <span className="timeline-date">{exp.period}</span>
                                <h3 className="timeline-title">{exp.role}</h3>
                                <h4 className="timeline-company">{exp.company}</h4>
                                <p>{exp.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Experience;
