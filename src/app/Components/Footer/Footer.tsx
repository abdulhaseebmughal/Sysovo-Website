/**
 * Footer Component
 *
 * @description Main website footer with company information, contact details, social media links,
 * and multiple office locations. Features three-column layout with responsive design.
 *
 * @sections
 * 1. Top Row:
 *    - Logo (Sysovo brand)
 *    - Social Media Links (Facebook, LinkedIn, Instagram)
 *    - Quick Navigation Links (Home, About, Services, Clients, Careers, Contact)
 *
 * 2. Location Section:
 *    - United States office (Everett, WA)
 *    - Canada office (Toronto, ON)
 *    - Pakistan office (Karachi)
 *
 * 3. Copyright Section:
 *    - Copyright notice
 *    - Legal links (Terms & Condition, Privacy Policy, Contact)
 *
 * @features
 * - Multi-location contact information with phone numbers
 * - Social media integration with external links
 * - Quick navigation menu
 * - Decorative blur shapes for visual effect
 * - Smooth scroll-triggered animations with Framer Motion
 * - Enhanced cursor pointer styles for all interactive elements
 * - Responsive grid layout
 *
 * @layout
 * - Desktop: 3 columns for locations, 4/4/4 split for top section
 * - Mobile: Stacked single column layout
 *
 * @used_in All pages via DefaultLayout (src/app/(defaultLayout)/layout.tsx)
 */

'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import AnimatedSection from '../Common/AnimatedSection';
import AnimatedItem from '../Common/AnimatedItem';

const Footer = () => {
    return (
        <footer className="agenko-footer gray-dark pt-130 primary-black-bg">
            {/* Decorative background shapes - commented out SVG elements */}
            {/* <div className="shape shape-one"><span><img className="rotate360" src="/assets/images/creative-agency/footer/element1.png" alt="Shape" /></span></div> */}
            {/* <div className="shape shape-two"><span><img className="rotate360" src="/assets/images/creative-agency/footer/element2.png" alt="Shape" /></span></div> */}

            {/* Decorative blur effects */}
            <div className="shape shape-blur_one">
                <span></span>
            </div>
            <div className="shape shape-blur_two">
                <span></span>
            </div>

            {/* Main Footer Content */}
            <div className="footer-widget-area pb-80">
                <div className="container">
                    {/* Top Row - Logo, Social Media, Quick Links */}
                    <div className="row mb-50">
                        {/* Column 1 - Company Logo */}
                        <div className="col-lg-4 col-md-6">
                            <AnimatedSection variant="fadeUp" delay={0.1}>
                                <div className="footer-logo mb-30">
                                    <Link href="/" aria-label="Sysovo Homepage" style={{ cursor: 'pointer' }}>
                                        <Image
                                            src="/assets/images/pages/top-buttom/footer-logo.png"
                                            alt="Sysovo Logo"
                                            width={200}
                                            height={175}
                                            loading="lazy"
                                        />
                                    </Link>
                                </div>
                            </AnimatedSection>
                        </div>

                        {/* Column 2 - Social Media & Contact Email */}
                        <div className="col-lg-4 col-md-6">
                            <AnimatedSection variant="fadeUp" delay={0.2}>
                                <div>
                                    <h4 className="widget-title mb-20">Reach Us Anytime</h4>
                                    {/* Social Media Links */}
                                    <div className="social-links mb-20">
                                        <a
                                            href="https://www.facebook.com/61579279917169/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Visit our Facebook page"
                                            style={{ marginRight: '15px', fontSize: '20px', cursor: 'pointer' }}
                                        >
                                            <i className="bi bi-facebook"></i>
                                        </a>
                                        <a
                                            href="https://www.linkedin.com/company/sysovo"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Visit our LinkedIn page"
                                            style={{ marginRight: '15px', fontSize: '20px', cursor: 'pointer' }}
                                        >
                                            <i className="bi bi-linkedin"></i>
                                        </a>
                                        <a
                                            href="https://www.instagram.com/sysovo__/"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Visit our Instagram page"
                                            style={{ marginRight: '15px', fontSize: '20px', cursor: 'pointer' }}
                                        >
                                            <i className="bi bi-instagram"></i>
                                        </a>
                                        <a
                                            href="https://www.trustpilot.com"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Visit our Trustpilot page"
                                            style={{ marginRight: '15px', fontSize: '20px', cursor: 'pointer' }}
                                        >
                                            <i className="bi bi-star-fill"></i>
                                        </a>
                                        <a
                                            href="https://www.google.com/search?q=sysovo&sca_esv=5cb444661cf9bcf8&sxsrf=AE3TifP348bjFjjZYhzSUMtJc8RSkM2IzQ%3A1764938540638&ei=LNMyaZreJvTti-gPm47kyAw&ved=0ahUKEwiapI-2vKaRAxX09gIHHRsHGckQ4dUDCBE&uact=5&oq=sysovo&gs_lp=Egxnd3Mtd2l6LXNlcnAiBnN5c292bzIEECMYJzIEECMYJzIEECMYJzIFEAAYgAQyAhAmMggQABiABBiiBDIIEAAYgAQYogQyCBAAGIAEGKIEMggQABiABBiiBDIIEAAYgAQYogRIzhZQtwxY0hRwAXgBkAEAmAGRAqABvwmqAQUwLjQuMrgBA8gBAPgBAZgCB6AC9gnCAgoQABhHGNYEGLADwgILEAAYgAQYigUYkQLCAhEQLhiABBiKBRiRAhjHARjRA8ICDRAAGIAEGIoFGEMYsQPCAhEQLhiABBixAxiDARjHARjRA8ICCxAAGIAEGLEDGIMBwgIOEAAYgAQYigUYsQMYgwHCAgoQABiABBiKBRhDwgIUEC4YgAQYigUYkQIYsQMYxwEY0QPCAhMQLhiABBiKBRhDGLEDGMcBGNEDwgIQEC4YgAQYigUYQxjHARjRA8ICFhAuGIAEGIoFGEMYsQMYgwEYxwEY0QPCAgoQLhiABBiKBRhDwgIIEAAYgAQYsQPCAgkQABiABBgKGAuYAwCIBgGQBgiSBwUxLjMuM6AHmz6yBwUwLjMuM7gH8gnCBwcwLjEuNC4yyAct&sclient=gws-wiz-serp#lrd=0x61ef1666bb691b5b:0x523824e652ba3645,3,,,,"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            aria-label="Visit our Google Business Profile"
                                            style={{ fontSize: '20px', cursor: 'pointer' }}
                                        >
                                            <i className="bi bi-google"></i>
                                        </a>
                                    </div>
                                    {/* Contact Email */}
                                    <p>
                                        <a href="mailto:info@sysovo.com" aria-label="Email us at info@sysovo.com" style={{ cursor: 'pointer' }}>
                                            info@sysovo.com
                                        </a>
                                    </p>
                                </div>
                            </AnimatedSection>
                        </div>

                        {/* Column 3 - Quick Navigation Links */}
                        <div className="col-lg-4 col-md-12">
                            <AnimatedSection variant="fadeUp" delay={0.3}>
                                <div>
                                    <h4 className="widget-title mb-20">Quick Links</h4>
                                    <ul
                                        className="footer-nav"
                                        style={{
                                            display: 'flex',
                                            flexWrap: 'wrap',
                                            gap: '10px 20px',
                                            listStyle: 'none',
                                            padding: 0,
                                        }}
                                    >
                                        <li><Link href="/" style={{ cursor: 'pointer' }}>Home</Link></li>
                                        <li><Link href="/about" style={{ cursor: 'pointer' }}>About</Link></li>
                                        <li><Link href="/service" style={{ cursor: 'pointer' }}>Services</Link></li>
                                        <li><Link href="/project" style={{ cursor: 'pointer' }}>Clients</Link></li>
                                        <li><Link href="/contact" style={{ cursor: 'pointer' }}>Careers</Link></li>
                                        <li><Link href="/contact" style={{ cursor: 'pointer' }}>Contact</Link></li>
                                    </ul>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                    

                    {/* Office Locations Section - 3 Global Offices */}
                    <AnimatedSection variant="stagger" staggerChildren={0.15} delay={0.2}>
                        <div className="row">
                            {/* United States Office */}
                            <div className="col-lg-4 col-md-6">
                                <AnimatedItem variant="fadeUp">
                                    <div className="footer-widget mb-40">
                                        <h4
                                            className="widget-title mb-15"
                                            style={{ color: 'var(--primary-color)' }}
                                        >
                                            UNITED STATES
                                        </h4>
                                        <p style={{ fontSize: '14px', marginBottom: '10px' }}>
                                            5809 Highway Pl Apt B101, Everett, Wa 98203-6037 <br />United States
                                        </p>
                                        <p style={{ fontSize: '14px' }}>
                                            <strong>PHONE:</strong>{' '}
                                            <a href="tel:+12892368271" aria-label="Call US office" style={{ cursor: 'pointer' }}>
                                                +1 (289) 236-8271
                                            </a>
                                        </p>
                                    </div>
                                </AnimatedItem>
                            </div>

                            {/* Canada Office */}
                            <div className="col-lg-4 col-md-6">
                                <AnimatedItem variant="fadeUp">
                                    <div className="footer-widget mb-40">
                                        <h4
                                            className="widget-title mb-15"
                                            style={{ color: 'var(--primary-color)' }}
                                        >
                                            CANADA
                                        </h4>
                                        <p style={{ fontSize: '14px', marginBottom: '10px' }}>
                                            828 Eastern Ave, Toronto, ON M4L 1A1 Canada
                                        </p>
                                        <p style={{ fontSize: '14px' }}>
                                            <strong>PHONE:</strong>{' '}
                                            <a href="tel:+14379702681" aria-label="Call Canada office" style={{ cursor: 'pointer' }}>
                                                +1 (437) 970-2681
                                            </a>
                                        </p>
                                    </div>
                                </AnimatedItem>
                            </div>

                            {/* Pakistan Office */}
                            <div className="col-lg-4 col-md-6">
                                <AnimatedItem variant="fadeUp">
                                    <div className="footer-widget mb-40">
                                        <h4
                                            className="widget-title mb-15"
                                            style={{ color: 'var(--primary-color)' }}
                                        >
                                            PAKISTAN
                                        </h4>
                                        <p style={{ fontSize: '14px', marginBottom: '10px' }}>
                                            Plot # 45C, 3rd Floor, Zulfiqar Commercial Street 1, Phase VIII DHA,
                                            Karachi, Pakistan
                                        </p>
                                        <p style={{ fontSize: '14px' }}>
                                            <strong>PHONE:</strong>{' '}
                                            <a href="tel:+923002566100" aria-label="Call Pakistan office" style={{ cursor: 'pointer' }}>
                                                +92 300-2566100
                                            </a>
                                        </p>
                                    </div>
                                </AnimatedItem>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>

            {/* Footer Copyright Bar */}
            <div className="footer-copyright">
                <div className="container">
                    <AnimatedSection variant="fadeIn" delay={0.4}>
                        <div className="row">
                            {/* Left - Copyright Text */}
                            <div className="col-md-6">
                                <div className="copyright-text">
                                    <p>
                                        &copy; 2025 <span>Sysovo</span> - All Rights Reserved.
                                    </p>
                                </div>
                            </div>

                            {/* Right - Legal Links */}
                            <div className="col-md-6">
                                <div className="copyright-nav">
                                    <ul>
                                        <li>
                                            <a href="#" aria-label="Terms and Conditions" style={{ cursor: 'pointer' }}>
                                                Terms & Condition
                                            </a>
                                        </li>
                                        <li>
                                            <a href="#" aria-label="Privacy Policy" style={{ cursor: 'pointer' }}>
                                                Privacy Policy
                                            </a>
                                        </li>
                                        <li>
                                            <Link href="/contact" style={{ cursor: 'pointer' }}>Contact</Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </footer>
    );
};

export default Footer;