/**
 * Cta2 Component (Call-to-Action Section 2)
 *
 * @description Business growth call-to-action section with "Ready to Scale Your Business?"
 * messaging. Features eye-catching text layout with lightning bolt icon and team avatars.
 * Encourages users to explore services.
 *
 * @features
 * - Large headline text with "fill-text" styling effect
 * - Lightning bolt icon for visual emphasis
 * - CTA button linking to services page
 * - Decorative team member avatars (3 SVG images)
 * - Two-column responsive layout
 * - Animation effects (pf_fadeup) for smooth entrance
 *
 * @layout
 * - Desktop: 2 columns (7/5 split) - Text left, images right
 * - Mobile: Stacked single column layout
 *
 * @used_in
 * - Homepage (src/app/(defaultLayout)/page.tsx)
 * - Team page (src/app/(defaultLayout)/team/page.tsx)
 */

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Cta2 = () => {
    return (
        <section className="agenko-join-team pt-80 pb-80">
            <div className="container">
                <div className="row">
                    {/* Left Column - CTA Text and Button */}
                    <div className="col-lg-7">
                        {/* Large headline with lightning bolt icon */}
                        <div className="big-text mb-50 pf_fadeup">
                            <span className="fill-text">Ready to</span>
                            <span>
                                <Image
                                    src="/assets/images/pages/shape/flash.svg"
                                    alt="Lightning bolt icon"
                                    width={135}
                                    height={135}
                                    loading="lazy"
                                />
                                Scale Your
                            </span>
                            <span>Business?</span>
                        </div>

                        {/* CTA Button - Links to services page */}
                        <div className="pf_fadeup">
                            <Link href="/service" className="theme-btn style-two">
                                Explore All Services →
                            </Link>
                        </div>
                    </div>

                    {/* Right Column - Decorative Team Avatar Images */}
                    <div className="col-lg-5">
                        <div className="agenko-team-image float-lg-end mb-30">
                            <div className="row align-items-center">
                                {/* First avatar - single image in left column */}
                                <div className="col-6">
                                    <div className="agenko-image mb-20 pf_fadeup">
                                        <Image
                                            src="/assets/images/pages/team/team-thumb1.svg"
                                            alt="Team member avatar"
                                            width={200}
                                            height={204}
                                            loading="lazy"
                                        />
                                    </div>
                                </div>

                                {/* Second and third avatars - stacked in right column */}
                                <div className="col-6">
                                    <div className="agenko-image mb-20 pf_fadeup">
                                        <Image
                                            src="/assets/images/pages/team/team-thumb2.svg"
                                            alt="Team member avatar"
                                            width={190}
                                            height={182}
                                            loading="lazy"
                                        />
                                    </div>
                                    <div className="agenko-image mb-20 pf_fadeup">
                                        <Image
                                            src="/assets/images/pages/team/team-thumb3.svg"
                                            alt="Team member avatar"
                                            width={220}
                                            height={187}
                                            loading="lazy"
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Cta2;