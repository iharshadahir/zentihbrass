'use client';

import Image from 'next/image';
import './About.css';

const specialties = [
    'Outstanding Infrastructure',
    'Customized Products',
    'A Simple and Effective Transparent Pricing Structure',
    'RoHS Compliant Products',
    'The Dexterous Team of Professionals'
];

export default function About() {
    return (
        <section className="about">
            <div className="about__container">

                {/* Content Side */}
                <div className="about__content">
                    <div className="about__header">
                        <span className="about__label">Who We Are</span>
                        <h2 className="about__title">Pioneers in Brass Manufacturing</h2>
                    </div>

                    <div className="about__description">
                        <p>
                            ZenithBrass is a leading manufacturer of high-precision brass components,
                            serving industries worldwide with excellence and integrity. Our state-of-the-art
                            manufacturing facility combines decades of expertise with modern technology
                            to deliver superior quality products.
                        </p>
                        <p>
                            We pride ourselves on our ability to transform raw brass into precision-engineered
                            solutions that drive your business forward. From automotive to electrical industries,
                            our components are trusted for their durability and exact specifications.
                        </p>
                    </div>

                    <div className="about__specialties">
                        <h3 className="about__specialties-title">Why Choose ZenithBrass?</h3>
                        <ul className="about__list">
                            {specialties.map((item, index) => (
                                <li key={index} className="about__item">
                                    <span className="about__item-icon">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square" strokeLinejoin="miter">
                                            <polyline points="20 6 9 17 4 12"></polyline>
                                        </svg>
                                    </span>
                                    <span className="about__item-text">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Image Side */}
                <div className="about__image-wrapper">
                    <div className="about__image">
                        {/* Placeholder for facility image - using a gradient pattern for now */}
                        <div className="about__image-placeholder">
                            <div className="about__image-overlay">
                                <span className="about__image-badge">Est. 1975</span>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </section>
    );
}
