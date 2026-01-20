'use client';

import { useState, useEffect, useCallback } from 'react';
import Image from 'next/image';
import './Hero.css';

const heroImages = [
    {
        id: 1,
        src: '/brass1.jpg',
        alt: 'Precision brass manufacturing - Industrial Facility',
    },
    {
        id: 2,
        src: '/brass2.jpg',
        alt: 'High quality brass components',
    },
    {
        id: 3,
        src: '/brass3.jpg',
        alt: 'Advanced engineering excellence',
    },
];

const trustBadges = [
    { id: 1, src: '/badgeISO.webp', alt: 'ISO 9001:2015 Certified' },
    { id: 2, src: '/badgeTUVR.webp', alt: 'TUV Rheinland Certified' },
    { id: 3, src: '/badgeECOVADIS.webp', alt: 'EcoVadis Sustainability Rating' },
    { id: 4, src: '/badgeDUNS.webp', alt: 'DUNS Registered' },
];

export default function Hero() {
    const [currentSlide, setCurrentSlide] = useState(0);

    // Auto-play logic
    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % heroImages.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const goToSlide = (index) => {
        setCurrentSlide(index);
    };

    return (
        <section className="hero">
            {/* BACKGROUND LAYER (Clipped) */}
            <div className="hero__bg-layer">
                {heroImages.map((img, index) => (
                    <div
                        key={img.id}
                        className={`hero__bg-slide ${index === currentSlide ? 'active' : ''}`}
                    >
                        <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            priority={index === 0}
                            style={{ objectFit: 'cover' }}
                            quality={100}
                            sizes="100vw"
                        />
                    </div>
                ))}
                {/* Dark Overlay for Text Readability */}
                <div className="hero__overlay" />
            </div>

            {/* CONTENT LAYER */}
            <div className="hero__container">
                <div className="hero__content">
                    <div className="hero__label-wrapper">
                        <span className="hero__label">Precision Brass Manufacturing</span>
                    </div>

                    <h1 className="hero__headline">
                        ZenithBrass <br />
                        <span className="hero__headline-light">Engineering Excellence</span>
                    </h1>

                    <p className="hero__description">
                        Delivering high-precision brass components to global industries with
                        unmatched quality, reliability, and speed since 1975.
                    </p>

                    <div className="hero__actions">
                        <a href="/products" className="btn btn-primary hero__btn">
                            Explore Our Products
                        </a>
                        <a href="/contact" className="btn btn-white-outline hero__btn">
                            Request a Quote
                        </a>
                    </div>
                </div>

                {/* SLIDER CONTROLS */}
                <div className="hero__controls">
                    {heroImages.map((_, idx) => (
                        <button
                            key={idx}
                            className={`hero__dot ${idx === currentSlide ? 'active' : ''}`}
                            onClick={() => goToSlide(idx)}
                            aria-label={`Go to slide ${idx + 1}`}
                        />
                    ))}
                </div>
            </div>

            {/* BADGES LAYER (Breaking out of container) */}
            <div className="hero__badges-wrapper">
                <div className="hero__badges-strip">
                    {trustBadges.map((badge) => (
                        <div key={badge.id} className="hero__badge-card">
                            <div className="hero__badge-img-box">
                                <Image
                                    src={badge.src}
                                    alt={badge.alt}
                                    fill
                                    style={{ objectFit: 'contain' }}
                                    sizes="(max-width: 768px) 100px, 150px"
                                />
                            </div>
                            <span className="hero__tooltip">{badge.alt}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
