/**
 * Contact Page
 *
 * @description Contact page with form for users to reach out to Sysovo.
 * Includes contact information and inquiry form submission functionality.
 *
 * @route /contact
 *
 * @sections
 * - BreadCumb: Page header with title and description
 * - Contact: Contact form with fields for name, email, subject, and message
 *
 * @features
 * - Contact form submission via API route
 * - Email notifications to both user and admin
 * - Data stored in MongoDB database
 * - Multiple office locations displayed in footer
 * - Social media links for additional contact options
 *
 * @api_integration
 * - POST /api/contact: Handles form submission
 * - Sends confirmation email to user
 * - Sends notification email to admin
 * - Stores inquiry in database for tracking
 */

import BreadCumb from '../../Components/Common/BreadCumb';
import Contact from '../../Components/Contact/Contact';
import React from 'react';
import { Metadata } from 'next';

// SEO metadata for Contact page
export const metadata: Metadata = {
    title: 'Contact Us | Sysovo - Get in Touch',
    description:
        "Get in touch with Sysovo. We're here to help with your digital marketing, SEO, and web development needs. Contact us today for a free consultation.",
    keywords: 'contact sysovo, get in touch, digital agency contact, inquiry form, consultation',
};

const ContactPage = () => {
    return (
        <>
            {/* Page Header - Breadcrumb Navigation */}
            <BreadCumb
                Title="Contact"
                content="Sysovo empowers businesses with innovative digital marketing strategies & creative solutions"
            />

            {/* Contact Form & Information Section */}
            <Contact />
        </>
    );
};

export default ContactPage;  