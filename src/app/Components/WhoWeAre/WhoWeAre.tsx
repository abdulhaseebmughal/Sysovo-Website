"use client"
import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import AnimatedSection from '../Common/AnimatedSection';

const WhoWeAre = () => {
    return (
        <section className="agk-who-we gray-dark pt-80 pb-80">
            <div className="container">
                <div className="row">
                    <div className="col-xl-5">
                        <AnimatedSection variant="slideLeft" delay={0.1} duration={0.7}>
                            <div className="agk-content-box mb-50">
                                <div className="section-title mb-30">
                                    <span className="sub-title">Who We Are</span>
                                    <h2>The Owl Of The <br />Digital Age</h2>
                                </div>
                                <p className="mb-30">We are Sysovo, your reliable digital solutions & marketing agency. From SEO and web development to software solutions and brand identity, we don&apos;t just build, we scale your business.</p>
                                <ul className="check-list style-one mb-40">
                                    <li><i className="bi bi-check2-circle"></i>Reliable Digital Agency: Trusted in SEO & marketing solutions.</li>
                                    <li><i className="bi bi-check2-circle"></i>Results-Driven Approach: Focused on web & software growth.</li>
                                    <li><i className="bi bi-check2-circle"></i>Innovative Solutions: Creative digital strategies for modern businesses.</li>
                                    <li><i className="bi bi-check2-circle"></i>Client-Centric Services: Your business growth is our priority.</li>
                                    <li><i className="bi bi-check2-circle"></i>Expert Team: Skilled in web development & software solutions.</li>
                                </ul>
                                <div className="agk-button">
                                    <Link href="/about" className="theme-btn style-one">
                                        <span className="text-flip">
                                            <span className="text">LEARN MORE</span>
                                            <span className="text">LEARN MORE</span>
                                        </span>
                                    </Link>
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                    <div className="col-xl-7">
                        <AnimatedSection variant="slideRight" delay={0.2} duration={0.7}>
                            <div className="agk-play-image-box mb-50">
                                <div className="agk-image style-four">
                                    <Image
                                        src="/assets/images/digital-agency/features/who-1.svg"
                                        className="rounded-2"
                                        alt="Sysovo Digital Agency"
                                        width={743}
                                        height={501}
                                        priority
                                    />
                                </div>
                            </div>
                        </AnimatedSection>
                    </div>
                </div>
            </div>
            <div className="row">
                <div className="col-lg-12">
                    <AnimatedSection variant="fadeUp" delay={0.3}>
                        <div className="big-text text-center mt-80 pt-70">
                            <h2 className="text-anm-two">DIGITAL MODERN AGENCY</h2>
                        </div>
                    </AnimatedSection>
                </div>
            </div>
        </section>
    );
};

export default WhoWeAre;