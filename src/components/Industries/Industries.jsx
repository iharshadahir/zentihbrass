'use client';

import './Industries.css';

const industries = [
    {
        id: 'automotive',
        title: 'Automotive',
        description: 'Precision fuel system parts, sensor housings, and braking components.',
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                <path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2"></path>
                <circle cx="7" cy="17" r="2"></circle>
                <circle cx="17" cy="17" r="2"></circle>
            </svg>
        )
    },
    {
        id: 'electrical',
        title: 'Electrical & Electronics',
        description: 'Terminals, connectors, pins, and switchgear components for reliable conductivity.',
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                <rect x="2" y="2" width="20" height="20" rx="2" ry="2" />
                <path d="M11.5 22L12.5 2" />
                <path d="M22 11.5L2 12.5" />
                <path d="M7 7L17 17" />
                <path d="M17 7L7 17" />
            </svg>
        )
    },
    {
        id: 'plumbing',
        title: 'Plumbing & Sanitary',
        description: 'Fittings, valves, faucets, and inserts resistant to corrosion and high pressure.',
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                <path d="M12 22a10 10 0 0 0 6.64-16.14"></path>
            </svg>
        )
    },
    {
        id: 'telecom',
        title: 'Telecommunication',
        description: 'RF connectors, coaxial components, and antenna parts for clear signal transmission.',
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                <path d="M5 12.55a11 11 0 0 1 14.08 0"></path>
                <path d="M1.42 9a16 16 0 0 1 21.16 0"></path>
                <path d="M8.53 16.11a6 6 0 0 1 6.95 0"></path>
                <line x1="12" y1="20" x2="12.01" y2="20"></line>
            </svg>
        )
    },
    {
        id: 'engineering',
        title: 'General Engineering',
        description: 'Custom machined parts, bushings, and fasteners for heavy machinery and tools.',
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                <circle cx="12" cy="12" r="3"></circle>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path>
            </svg>
        )
    },
    {
        id: 'aerospace',
        title: 'Aerospace & Defense',
        description: 'High-tolerance components adhering to strict military and aerospace standards.',
        icon: (
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="square" strokeLinejoin="miter">
                <path d="M22 2L11 13"></path>
                <path d="M22 2l-7 20-4-9-9-4 20-7z"></path>
            </svg>
        )
    }
];

export default function Industries() {
    return (
        <section className="industries" id="industries">
            <div className="industries__container">

                <div className="industries__header">
                    <span className="industries__label">Our Reach</span>
                    <h2 className="industries__title">Industries We Serve</h2>
                    <p className="industries__subtitle">
                        Providing critical components to power diverse sectors across the globe.
                    </p>
                </div>

                <div className="industries__grid">
                    {industries.map((industry) => (
                        <div key={industry.id} className="industry-card">
                            <div className="industry-card__icon-wrapper">
                                {industry.icon}
                            </div>
                            <h3 className="industry-card__title">{industry.title}</h3>
                            <p className="industry-card__desc">{industry.description}</p>
                            <div className="industry-card__accent"></div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}
