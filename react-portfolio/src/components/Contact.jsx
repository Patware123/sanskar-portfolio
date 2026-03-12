import React, { useState } from 'react';
import { portfolioData } from '../data/portfolioData';

const Contact = () => {
    const [buttonText, setButtonText] = useState('Send Message');
    const [isSending, setIsSending] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSending(true);
        setButtonText('Sending...');

        // Simulate sending
        setTimeout(() => {
            setButtonText('Message Sent!');
            setTimeout(() => {
                setButtonText('Send Message');
                setIsSending(false);
                e.target.reset();
            }, 3000);
        }, 1500);
    };

    return (
        <>
            <section id="contact" className="contact-section section-padding stagger-reveal">
                <div className="container">
                    <div className="section-heading text-center">
                        <h2 className="section-title">Get In <span className="highlight">Touch</span></h2>
                        <p className="section-subtitle">Let's build something amazing together</p>
                    </div>

                    <div className="contact-content">
                        <div className="contact-info reveal-slide-right">
                            <h3>Let's Connect</h3>
                            <p>I'm currently available for freelance work and open to full-time opportunities. Drop me a line if you have a project in mind or just want to chat.</p>

                            <div className="social-links">
                                <a href={`https://github.com/${portfolioData.personal.github}`} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                                <a href={`https://linkedin.com/in/${portfolioData.personal.linkedin}`} target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                                <a href={`mailto:${portfolioData.personal.email}`} className="social-icon" aria-label="Email"><i className="fa-solid fa-envelope"></i></a>
                                <a href={`tel:${portfolioData.personal.phone.replace(/\s+/g, '')}`} className="social-icon" aria-label="Phone"><i className="fa-solid fa-phone"></i></a>
                            </div>
                        </div>

                        <div className="contact-form-wrapper reveal-slide-left">
                            <form id="contact-form" className="contact-form" onSubmit={handleSubmit}>
                                <div className="form-group">
                                    <input type="text" id="name" className="form-control" placeholder=" " required />
                                    <label htmlFor="name" className="form-label">Full Name</label>
                                </div>
                                <div className="form-group">
                                    <input type="email" id="email" className="form-control" placeholder=" " required />
                                    <label htmlFor="email" className="form-label">Email Address</label>
                                </div>
                                <div className="form-group">
                                    <textarea id="message" className="form-control" rows="5" placeholder=" " required></textarea>
                                    <label htmlFor="message" className="form-label">Your Message</label>
                                </div>
                                <button type="submit" className="btn btn-primary submit-btn" disabled={isSending}>
                                    <span>{buttonText}</span>
                                    <i className="fa-solid fa-paper-plane"></i>
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer component injected right below contact */}
            <footer className="footer">
                <div className="container text-center">
                    <p>&copy; {new Date().getFullYear()} {portfolioData.personal.name}. Designed & Built with passion.</p>
                </div>
            </footer>
        </>
    );
};

export default Contact;
