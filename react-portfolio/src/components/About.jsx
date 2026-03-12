import React from 'react';
import { portfolioData } from '../data/portfolioData';

const About = () => {
    return (
        <section id="about" className="about-section section-padding stagger-reveal">
            <div className="container">
                <div className="section-heading text-center">
                    <h2 className="section-title">About <span className="highlight">Me</span></h2>
                    <p className="section-subtitle">Get to know the developer behind the code</p>
                </div>

                <div className="about-content">
                    <div className="about-image-wrapper reveal-slide-right">
                        <div className="about-image">
                            <div className="img-placeholder" style={{ padding: 0 }}>
                                <img
                                    src="https://images.unsplash.com/photo-1531297172864-45d16c5b76b2?auto=format&fit=crop&q=80&w=800"
                                    alt="Developer Profile"
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                            </div>
                        </div>
                        <div className="experience-badge">
                            <span className="years">3+</span>
                            <span className="text">Years<br />Experience</span>
                        </div>
                    </div>

                    <div className="about-text reveal-slide-left">
                        <h3>{portfolioData.personal.tagline}</h3>
                        <p>{portfolioData.personal.objective}</p>
                        <p>{portfolioData.personal.summary}</p>

                        <div className="personal-info">
                            <div className="info-item">
                                <i className="fa-solid fa-location-dot"></i>
                                <div>
                                    <span className="label">Location</span>
                                    <span className="value">{portfolioData.personal.location}</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <i className="fa-solid fa-envelope"></i>
                                <div>
                                    <span className="label">Email</span>
                                    <span className="value">{portfolioData.personal.email}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
