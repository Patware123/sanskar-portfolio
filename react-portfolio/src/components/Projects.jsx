import React from 'react';
import { portfolioData } from '../data/portfolioData';

const Projects = () => {
    return (
        <section id="projects" className="projects-section section-padding stagger-reveal">
            <div className="container">
                <div className="section-heading text-center">
                    <h2 className="section-title">Featured <span className="highlight">Projects</span></h2>
                    <p className="section-subtitle">A selection of my recent work</p>
                </div>

                <div className="projects-grid">
                    {portfolioData.projects.map((project, index) => (
                        <div className="project-card reveal-up" style={{ transitionDelay: `${index * 0.1}s` }} key={index}>
                            <div className="project-image">
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                                />
                                <div className="project-overlay">
                                    <div className="project-links">
                                        <a href={project.github} className="btn-icon" aria-label="Github Repository"><i className="fa-brands fa-github"></i></a>
                                        <a href={project.demo} className="btn-icon" aria-label="Live Demo"><i className="fa-solid fa-up-right-from-square"></i></a>
                                    </div>
                                </div>
                            </div>
                            <div className="project-info">
                                <div className="project-tags">
                                    {project.tags.map((tag, tagIndex) => (
                                        <span key={tagIndex}>{tag}</span>
                                    ))}
                                </div>
                                <h3 className="project-title">{project.title}</h3>
                                <p className="project-desc">{project.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
