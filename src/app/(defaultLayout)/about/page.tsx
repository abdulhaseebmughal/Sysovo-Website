/**
 * About Page
 *
 * @description Company about page showcasing Sysovo's story, mission, team, and testimonials.
 * Provides comprehensive information about the digital agency's services and expertise.
 *
 * @route /about
 *
 * @sections
 * - BreadCumb: Page header with title and description
 * - About1: Company introduction and story section
 * - WhoWeAre2: Mission, vision, and values
 * - Team1: Featured team members (4 key members)
 * - Testimonial4: Client testimonials and success stories
 *
 * @seo_optimization
 * - Optimized meta title and description for digital agency keywords
 * - Focuses on SEO, web development, and brand strategy
 * - Includes relevant keywords for organic search visibility
 */

import About1 from '../../Components/About/About1';
import BreadCumb from '../../Components/Common/BreadCumb';
// Team section commented out - not displayed on about page
// import Team1 from '../../Components/Team/Team1';
import Testimonial4 from '../../Components/Testimonial/Testimonial4';
import WhoWeAre2 from '../../Components/WhoWeAre/WhoWeAre2';
import React from 'react';
import { Metadata } from 'next';

// SEO metadata for About page
export const metadata: Metadata = {
    title: 'About Us | Sysovo - Creative Digital Agency & SEO Experts',
    description:
        'Sysovo is a full-service digital marketing agency specializing in SEO, web development, and brand strategy to help businesses grow online.',
    keywords:
        'about sysovo, digital agency, SEO experts, web development, brand strategy, digital marketing agency, creative agency',
    openGraph: {
        title: 'About Sysovo - Digital Agency',
        description:
            'Full-service digital marketing agency specializing in SEO, web development, and brand strategy',
        type: 'website',
    },
};

const AboutPage = () => {
    return (
        <>
            {/* Page Header - Breadcrumb Navigation */}
            <BreadCumb
                Title="About Us"
                content="Sysovo is a full-service digital marketing agency specializing in SEO, web development, and brand strategy to help businesses grow online."
            />

            {/* Company Introduction Section */}
            <About1 />

            {/* Mission, Vision & Values Section */}
            <WhoWeAre2 />

            {/* Featured Team Members Section - COMMENTED OUT - NOT SHOWING ON UI */}
            {/* <Team1 /> */}

            {/* Client Testimonials Section */}
            <Testimonial4 />
        </>
    );
};

export default AboutPage;