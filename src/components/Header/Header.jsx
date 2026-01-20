'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import './Header.css';

const navLinks = [
    { name: 'Home', href: '/' },
    { name: 'Company', href: '/company' },
    { name: 'Products', href: '/products' },
    { name: 'Quality', href: '/quality' },
    { name: 'News', href: '/news' },
    { name: 'Career', href: '/career' },
    { name: 'Contact', href: '/contact' },
];

export default function Header() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(!isMobileMenuOpen);
    };

    return (
        <header className={`header ${isScrolled ? 'header--scrolled' : ''}`}>
            <div className="header__container">
                {/* Logo */}
                <Link href="/" className="header__logo">
                    <div className="header__logo-icon">
                        <span className="header__logo-letter">Z</span>
                    </div>
                    <div className="header__logo-text">
                        <span className="header__logo-name">ZenithBrass</span>
                        <span className="header__logo-tagline">Precision Engineering</span>
                    </div>
                </Link>

                {/* Navigation */}
                <nav className={`header__nav ${isMobileMenuOpen ? 'header__nav--open' : ''}`}>
                    <ul className="header__nav-list">
                        {navLinks.map((link) => (
                            <li key={link.name} className="header__nav-item">
                                <Link
                                    href={link.href}
                                    className="header__nav-link"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.name}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* CTA Button */}
                <Link href="/contact" className="header__cta btn btn-primary">
                    Get in Touch
                </Link>

                {/* Mobile Menu Toggle */}
                <button
                    className={`header__mobile-toggle ${isMobileMenuOpen ? 'header__mobile-toggle--active' : ''}`}
                    onClick={toggleMobileMenu}
                    aria-label="Toggle menu"
                >
                    <span></span>
                    <span></span>
                    <span></span>
                </button>
            </div>
        </header>
    );
}
