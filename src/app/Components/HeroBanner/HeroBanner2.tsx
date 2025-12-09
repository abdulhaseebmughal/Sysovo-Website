'use client';

import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import AnimatedSection from '../Common/AnimatedSection';
import AnimatedItem from '../Common/AnimatedItem';

const  HeroBanner2 = () => {
    return (
        <section className="agk-hero">
            <div className="hero-wrapper-two">
                {/* <div className="shape shape-one"><span><Image className="rotate360" src="/assets/images/pages/service/sysovo-round.svg" alt="img" width={135} height={135} /></span></div> */}
                <div className="shape shape-two"><span><Image className="animate-float-bob-y" src="/assets/images/digital-agency/hero/shape/shape2.png" alt="img" width={40} height={80} /></span></div>
                <div className="shape circle-one"><span></span></div>
                <div className="shape circle-two"><span></span></div>
                <div className="container">
                    <div className="row">
                        <div className="col-lg-12">
                            <AnimatedSection variant="fadeUp" delay={0} duration={0.8}>
                                <div className="hero-content" style={{ marginBottom: '80px' }}>
                                    <h1 style={{ textAlign: 'left', marginBottom: '20px' }}>
                                        <span className="text-anm">Sysovo</span>
                                        <span className="text-anm">Digital & Software Solutions</span>
                                    </h1>
                                    <div style={{ textAlign: 'left', maxWidth: '500px' }}>
                                        <div className="text-box">
                                            <p style={{ marginBottom: '25px' }}>At Sysovo, we grow your business with digital marketing, SEO, web development, software solutions, social media marketing, and brand design.</p>
                                            <div className="hero-button">
                                                <Link href="/project" className="theme-btn style-two" style={{ cursor: 'pointer' }}>
                                                    LEARN MORE
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                    <div className="row">
                        <div className="col-lg-4">
                            <AnimatedSection variant="stagger" staggerChildren={0.1} delay={0.3}>
                                <ul className="service-list">
                                    <AnimatedItem variant="fadeUp">
                                        <li>
                                            <Link href="/service" className="agenko-iconic-box style-one" style={{ cursor: 'pointer' }}>
                                                <div className="icon">
                                                    <i className="bi bi-code-square"></i>
                                                </div>
                                                <div className="content">
                                                    <h4 className="title">Web Development</h4>
                                                </div>
                                            </Link>
                                        </li>
                                    </AnimatedItem>
                                    <AnimatedItem variant="fadeUp">
                                        <li>
                                            <Link href="/service" className="agenko-iconic-box style-one" style={{ cursor: 'pointer' }}>
                                                <div className="icon">
                                                    <i className="bi bi-search"></i>
                                                </div>
                                                <div className="content">
                                                    <h4 className="title">SEO & SEVO</h4>
                                                </div>
                                            </Link>
                                        </li>
                                    </AnimatedItem>
                                    <AnimatedItem variant="fadeUp">
                                        <li>
                                            <Link href="/service" className="agenko-iconic-box style-one" style={{ cursor: 'pointer' }}>
                                                <div className="icon">
                                                    <i className="bi bi-palette"></i>
                                                </div>
                                                <div className="content">
                                                    <h4 className="title">Graphic Design</h4>
                                                </div>
                                            </Link>
                                        </li>
                                    </AnimatedItem>
                                    <AnimatedItem variant="fadeUp">
                                        <li>
                                            <Link href="/service" className="agenko-iconic-box style-one" style={{ cursor: 'pointer' }}>
                                                <div className="icon">
                                                    <i className="bi bi-cpu"></i>
                                                </div>
                                                <div className="content">
                                                    <h4 className="title">Software Development</h4>
                                                </div>
                                            </Link>
                                        </li>
                                    </AnimatedItem>
                                </ul>
                            </AnimatedSection>
                        </div>
                        <div className="col-lg-8">
                            <AnimatedSection variant="scaleUp" delay={0.4} duration={0.8}>
                                <div className="hero-image style-one">
                                    <Image src="/assets/images/digital-agency/hero/hero-img1.svg" alt="Hero Image" width={880} height={460} priority />
                                </div>
                            </AnimatedSection>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HeroBanner2;