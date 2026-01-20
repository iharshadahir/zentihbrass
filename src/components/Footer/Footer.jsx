'use client';

import Link from 'next/link';
import './Footer.css';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer">
            <div className="footer__container">

                {/* Top Section */}
                <div className="footer__top">
                    <div className="footer__col footer__col--brand">
                        <Link href="/" className="footer__logo">
                            <span className="footer__logo-icon">Z</span>
                            <span className="footer__logo-text">ZenithBrass</span>
                        </Link>
                        <p className="footer__desc">
                            Your trusted partner for high-precision brass components and engineering solutions.
                            Delivering quality since 1975.
                        </p>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__heading">Quick Links</h4>
                        <ul className="footer__links">
                            <li><Link href="/">Home</Link></li>
                            <li><Link href="/company">Company</Link></li>
                            <li><Link href="/products">Products</Link></li>
                            <li><Link href="/quality">Quality</Link></li>
                            <li><Link href="/contact">Contact</Link></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__heading">Products</h4>
                        <ul className="footer__links">
                            <li><Link href="/products/copper">Copper Components</Link></li>
                            <li><Link href="/products/fasteners">Fasteners</Link></li>
                            <li><Link href="/products/electrical">Electrical Parts</Link></li>
                            <li><Link href="/products/automotive">Automotive Parts</Link></li>
                            <li><Link href="/products/custom">Custom Solutions</Link></li>
                        </ul>
                    </div>

                    <div className="footer__col">
                        <h4 className="footer__heading">Connect</h4>
                        <div className="footer__socials">
                            <a href="#" className="footer__social-link" aria-label="LinkedIn">IN</a>
                            <a href="#" className="footer__social-link" aria-label="Facebook">FB</a>
                            <a href="#" className="footer__social-link" aria-label="Twitter">TW</a>
                        </div>
                        <p className="footer__contact-alt">
                            info@zenithbrass.com
                        </p>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {currentYear} ZenithBrass Industries. All rights reserved.
                    </p>
                    <div className="footer__legal">
                        <Link href="/privacy">Privacy Policy</Link>
                        <Link href="/terms">Terms of Service</Link>
                    </div>
                </div>

            </div>
        </footer>
    );
}
