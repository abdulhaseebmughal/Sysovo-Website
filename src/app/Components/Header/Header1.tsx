/**
 * Header1 Component
 *
 * @description Main website header with sticky scroll behavior, mobile navigation toggle,
 * and responsive design. Features logo, navigation menu, and "Let's Talk" CTA button.
 *
 * @features
 * - Sticky header that shows/hides on scroll (scroll up: shows, scroll down: hides)
 * - Mobile hamburger menu toggle for responsive navigation
 * - Logo with image optimization
 * - Primary navigation menu (Nav component)
 * - CTA button linking to contact page
 * - Dynamic CSS classes based on scroll position and mobile state
 *
 * @props
 * - variant: Optional CSS class variant for different header styles
 *
 * @behavior
 * - Scrolling down: Header hides (cs-gescout_sticky)
 * - Scrolling up: Header shows (cs-gescout_show cs-gescout_sticky)
 * - At top: Header in default state
 * - Mobile toggle: Opens/closes mobile navigation menu
 *
 * @performance
 * - Uses passive scroll event listener for better performance
 * - Cleanup scroll listener on unmount to prevent memory leaks
 * - Image optimization through Next.js Image component
 */

"use client"
import { useEffect, useState, memo } from 'react';
import Nav from './Nav';
import Link from 'next/link';
import Image from 'next/image';

// TypeScript interface for component props
interface Header1Props {
    variant?: string;
}

function Header1Component({ variant }: Header1Props) {
    // State management
    const [mobileToggle, setMobileToggle] = useState<boolean>(false); // Mobile menu open/close
    const [isSticky, setIsSticky] = useState<string>(""); // Sticky header CSS classes
    const [prevScrollPos, setPrevScrollPos] = useState<number>(0); // Previous scroll position

    // Sticky header scroll behavior effect
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollPos = window.scrollY;

            // Scrolling down - hide header
            if (currentScrollPos > prevScrollPos) {
                setIsSticky('cs-gescout_sticky');
            }
            // Scrolling up (not at top) - show sticky header
            else if (currentScrollPos !== 0) {
                setIsSticky('cs-gescout_show cs-gescout_sticky');
            }
            // At top of page - default state
            else {
                setIsSticky('');
            }

            setPrevScrollPos(currentScrollPos);
        };

        // Add scroll event listener with passive option for better performance
        window.addEventListener('scroll', handleScroll, { passive: true });

        // Cleanup event listener on component unmount
        return () => {
            window.removeEventListener('scroll', handleScroll);
        };
    }, [prevScrollPos]);

    return (
        <header
            className={`cs_site_header header_style_2 cs_style_1 header_sticky_style1 ${
                variant || ''
            } cs_sticky_header cs_site_header_full_width ${
                mobileToggle ? 'cs_mobile_toggle_active' : ''
            } ${isSticky}`}
            style={{
                background: 'rgba(0, 0, 0, 0.3)',
                backdropFilter: 'blur(15px)',
                WebkitBackdropFilter: 'blur(15px)',
                borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
                transition: 'all 0.3s ease'
            }}
        >
            <div className="cs_main_header">
                <div className="container">
                    <div className="cs_main_header_in">
                        {/* Left Section - Logo */}
                        <div className="cs_main_header_left">
                            <Link className="cs_site_branding" href="/" aria-label="Sysovo Homepage">
                                <Image
                                   src="/assets/images/pages/top-buttom/header-logo.svg"
                                    alt="Sysovo Logo"
                                    width={170}
                                    height={50}
                                    priority
                                />
                            </Link>
                        </div>

                        {/* Center Section - Navigation Menu */}
                        <div className="cs_main_header_center">
                            <div className="cs_nav cs_primary_font fw-medium">
                                {/* Mobile Menu Toggle Button (Hamburger Icon) */}
                                <span
                                    className={
                                        mobileToggle
                                            ? 'cs-munu_toggle cs_teggle_active'
                                            : 'cs-munu_toggle'
                                    }
                                    onClick={() => setMobileToggle(!mobileToggle)}
                                    role="button"
                                    aria-label="Toggle mobile menu"
                                    aria-expanded={mobileToggle}
                                >
                                    <span></span>
                                </span>

                                {/* Main Navigation Component */}
                                <Nav setMobileToggle={setMobileToggle} />
                            </div>
                        </div>

                        {/* Right Section - CTA Button */}
                        <div className="cs_main_header_right">
                            <div className="header-btn d-flex align-items-center">
                                <a
                                    href="https://calendly.com/smallspacefinds"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="cta-button"
                                    style={{
                                        backgroundColor: '#CCFF00',
                                        color: '#000000',
                                        padding: '12px 25px',
                                        borderRadius: '5px',
                                        fontWeight: '600',
                                        display: 'inline-block',
                                        textDecoration: 'none',
                                        cursor: 'pointer',
                                    }}
                                >
                                    LET&apos;S TALK
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
}

// Export memoized component for better performance
export default memo(Header1Component);
