'use client';

import { useState } from 'react';
import './Contact.css';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log('Form submitted:', formData);
        alert('Thank you for your message. We will get back to you shortly.');
    };

    return (
        <section className="contact" id="contact">
            <div className="contact__container">

                <div className="contact__header">
                    <span className="contact__label">Contact Us</span>
                    <h2 className="contact__title">Get in Touch</h2>
                    <p className="contact__subtitle">
                        Ready to discuss your requirements? Our team is here to help you with precision solutions.
                    </p>
                </div>

                <div className="contact__content">
                    {/* Contact Info */}
                    <div className="contact__info">
                        <h3 className="contact__info-title">Global Headquarters</h3>

                        <div className="contact__details">
                            <div className="contact__item">
                                <span className="contact__icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                                        <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                                        <circle cx="12" cy="10" r="3"></circle>
                                    </svg>
                                </span>
                                <div className="contact__text">
                                    <strong>ZenithBrass Industries</strong>
                                    <p>Plot No. 123, GIDC Industrial Estate,</p>
                                    <p>Jamnagar - 361004, Gujarat, INDIA</p>
                                </div>
                            </div>

                            <div className="contact__item">
                                <span className="contact__icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                                        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                                    </svg>
                                </span>
                                <div className="contact__text">
                                    <strong>Phone</strong>
                                    <p>+91 98765 43210</p>
                                </div>
                            </div>

                            <div className="contact__item">
                                <span className="contact__icon">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                                        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                                        <polyline points="22,6 12,13 2,6"></polyline>
                                    </svg>
                                </span>
                                <div className="contact__text">
                                    <strong>Email</strong>
                                    <p>info@zenithbrass.com</p>
                                    <p>sales@zenithbrass.com</p>
                                </div>
                            </div>
                        </div>

                        <div className="contact__map">
                            {/* Map Placeholder */}
                            <div className="contact__map-frame">
                                <span>Google Map Placeholder</span>
                            </div>
                        </div>
                    </div>

                    {/* Contact Form */}
                    <div className="contact__form-wrapper">
                        <form className="contact__form" onSubmit={handleSubmit}>
                            <div className="contact__form-row">
                                <div className="contact__form-group">
                                    <label htmlFor="name">Full Name</label>
                                    <input
                                        type="text"
                                        id="name"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                                <div className="contact__form-group">
                                    <label htmlFor="phone">Phone Number</label>
                                    <input
                                        type="tel"
                                        id="phone"
                                        name="phone"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="contact__form-group">
                                <label htmlFor="email">Email Address</label>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    required
                                />
                            </div>

                            <div className="contact__form-group">
                                <label htmlFor="subject">Subject</label>
                                <select
                                    id="subject"
                                    name="subject"
                                    value={formData.subject}
                                    onChange={handleChange}
                                    required
                                >
                                    <option value="">Select a topic</option>
                                    <option value="quote">Request a Quote</option>
                                    <option value="product">Product Inquiry</option>
                                    <option value="partnership">Partnership Opportunity</option>
                                    <option value="other">Other</option>
                                </select>
                            </div>

                            <div className="contact__form-group">
                                <label htmlFor="message">Message</label>
                                <textarea
                                    id="message"
                                    name="message"
                                    rows="5"
                                    value={formData.message}
                                    onChange={handleChange}
                                    required
                                ></textarea>
                            </div>

                            <button type="submit" className="btn btn-primary contact__submit">
                                Send Message
                            </button>
                        </form>
                    </div>
                </div>

            </div>
        </section>
    );
}
