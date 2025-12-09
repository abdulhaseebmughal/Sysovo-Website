/**
 * Homepage (Landing Page)
 *
 * @description Main landing page of the Sysovo website showcasing all key sections:
 * hero banner, services, about, process, projects, testimonials, team, and FAQ.
 * Implements performance optimization through dynamic imports for below-fold components.
 *
 * @route /
 *
 * @sections
 * 1. HeroBanner2 - Hero section with main CTA
 * 2. TechMarquee - Scrolling technology logos
 * 3. Services2 - Featured services showcase
 * 4. WhoWeAre - About/company introduction
 * 5. Process1 - Work process/methodology
 * 6. Project1 - Portfolio/case studies
 * 7. Testimonial2 - Client testimonials
 * 8. Team1 - Featured team members (4 members)
 * 9. Cta2 - Call-to-action for service exploration
 * 10. Faq2 - Frequently asked questions
 *
 * @performance_optimization
 * - Dynamic imports for below-fold components reduce initial bundle size
 * - SSR enabled (ssr: true) for SEO benefits while maintaining code splitting
 * - Above-fold components (HeroBanner, TechMarquee, Services, WhoWeAre) loaded immediately
 * - Below-fold components lazy-loaded to improve initial page load time
 */

import dynamic from 'next/dynamic';
import HeroBanner2 from '../Components/HeroBanner/HeroBanner2';
import TechMarquee from '../Components/Marquee/TechMarquee';
import Services2 from '../Components/Services/Services2';
import WhoWeAre from '../Components/WhoWeAre/WhoWeAre';
import React from 'react';
import type { Metadata } from 'next';

// Dynamic imports for below-fold components to optimize bundle size and page load
// SSR enabled maintains SEO benefits while code-splitting reduces initial JS payload
const Process1 = dynamic(() => import('../Components/Process/Process1'), { ssr: true });
const Project1 = dynamic(() => import('../Components/Project/Project1'), { ssr: true });
const Testimonial2 = dynamic(() => import('../Components/Testimonial/Testimonial2'), { ssr: true });
// Team section commented out - not displayed on homepage
// const Team1 = dynamic(() => import('../Components/Team/Team1'), { ssr: true });
const Cta2 = dynamic(() => import('../Components/Cta/Cta2'), { ssr: true });
const Faq2 = dynamic(() => import('../Components/Faq/Faq2'), { ssr: true });

// SEO metadata for homepage
export const metadata: Metadata = {
    title: 'Sysovo - Digital Marketing & Web Development Agency',
    description: 'Sysovo empowers businesses with innovative digital marketing strategies & creative solutions. Expert team delivering SEO, web development, design, and brand identity services.',
    keywords: 'digital marketing, web development, SEO, brand identity, software solutions, business growth, Sysovo, digital agency Pakistan',
    openGraph: {
        title: 'Sysovo - Digital Marketing & Web Development Agency',
        description: 'Innovative digital marketing strategies & creative solutions',
        type: 'website',
    },
};

const HomePage = () => {
    return (
        <>
            {/* Above-fold critical content - loaded immediately */}

            {/* Hero Banner - Main headline and CTA */}
            <HeroBanner2 />

            {/* Technology Partners Marquee - Scrolling logos */}
            <TechMarquee />

            {/* Services Section - Core offerings */}
            <Services2 />

            {/* Who We Are Section - Company introduction */}
            <WhoWeAre />

            {/* Below-fold content - dynamically imported for performance */}

            {/* Our Process - Work methodology */}
            <Process1 />

            {/* Projects Portfolio - Case studies/work samples */}
            <Project1 />

            {/* Client Testimonials - Social proof */}
            <Testimonial2 />

            {/* Featured Team Members - COMMENTED OUT - NOT SHOWING ON UI */}
            {/* <Team1 /> */}

            {/* Blog Section - Commented out for now */}
            {/* <Blog1 /> */}

            {/* Call-to-Action - Encourage service exploration */}
            <Cta2 />

            {/* FAQ Section - Common questions and answers */}
            <Faq2 />
        </>
    );
};

export default HomePage;