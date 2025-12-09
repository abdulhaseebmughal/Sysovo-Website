'use client';

import Link from 'next/link';
import React from 'react';
import AnimatedSection from '../Common/AnimatedSection';
import AnimatedItem from '../Common/AnimatedItem';

const Services2 = () => {
    return (
                <section className="agk-services gray-dark pt-80 pb-80">
                        <div className="container">
                            <div className="row align-items-center">
                                <div className="col-lg-7">
                                    <AnimatedSection variant="fadeUp" delay={0.1}>
                                        <div className="section-title mb-65">
                                            <span className="sub-title">Our Services</span>
                                            <h2>Transform Your Business With Expert
                                                Digital & Software Solutions</h2>
                                        </div>
                                    </AnimatedSection>
                                </div>
                                <div className="col-lg-5">
                                    {/* <div className="text-box mb-60 pf_fadeup">
                                        <p>We are Sysovo, your reliable digital marketing agency. From SEO and web development to software solutions and brand identity, we don’t just build, we scale your business.</p>
                                    </div> */}
                                </div>
                            </div>
                            <AnimatedSection variant="stagger" staggerChildren={0.12} delay={0.2}>
                                <div className="row">
                                    <div className="col-lg-12">
                                        <AnimatedItem variant="fadeUp">
                                            <div className="agenko-card-item style-one mb-30">
                                                <div className="card-title">
                                                    <div className="sn-number">01</div>
                                                    <h3 className="title">Web Development</h3>
                                                </div>
                                                <div className="content">
                                                    <p>We create custom, responsive, and <span>SEO-optimized websites</span> using modern frameworks (WordPress, React, Shopify) to maximize performance and conversions.</p>
                                                </div>
                                                <div className="card-button">
                                                    <Link href="/service" className="theme-btn style-one" style={{ cursor: 'pointer' }}>
                                                        <span className="text-flip">
                                                            <span className="text">LEARN MORE</span>
                                                            <span className="text">LEARN MORE</span>
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </AnimatedItem>
                                    </div>
                                    <div className="col-lg-12">
                                        <AnimatedItem variant="fadeUp">
                                            <div className="agenko-card-item style-one mb-30">
                                                <div className="card-title">
                                                    <div className="sn-number">02</div>
                                                    <h3 className="title">Graphic Design</h3>
                                                </div>
                                                <div className="content">
                                                    <p>From logos to full brand assets, our <span>brand design agency</span> crafts visuals that tell your story and resonate with your audience.</p>
                                                </div>
                                                <div className="card-button">
                                                    <Link href="/service" className="theme-btn style-one" style={{ cursor: 'pointer' }}>
                                                        <span className="text-flip">
                                                            <span className="text">LEARN MORE</span>
                                                            <span className="text">LEARN MORE</span>
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </AnimatedItem>
                                    </div>
                                    <div className="col-lg-12">
                                        <AnimatedItem variant="fadeUp">
                                            <div className="agenko-card-item style-one mb-30">
                                                <div className="card-title">
                                                    <div className="sn-number">03</div>
                                                    <h3 className="title">Social Media Marketing (SMM)</h3>
                                                </div>
                                                <div className="content">
                                                    <p>We run result-oriented <span>social media marketing</span> strategies, combining content marketing and paid campaigns to grow your online community.</p>
                                                </div>
                                                <div className="card-button">
                                                    <Link href="/service" className="theme-btn style-one" style={{ cursor: 'pointer' }}>
                                                        <span className="text-flip">
                                                            <span className="text">LEARN MORE</span>
                                                            <span className="text">LEARN MORE</span>
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </AnimatedItem>
                                    </div>
                                    <div className="col-lg-12">
                                        <AnimatedItem variant="fadeUp">
                                            <div className="agenko-card-item style-one mb-30">
                                                <div className="card-title">
                                                    <div className="sn-number">04</div>
                                                    <h3 className="title">SEO & SEVO</h3>
                                                </div>
                                                <div className="content">
                                                    <p>Dominate search with next-gen <span>SEO</span>. We provide advanced search engine optimization, link building, and Search Everywhere Optimization (SEVO) to earn visibility across search engines and AI platforms.</p>
                                                </div>
                                                <div className="card-button">
                                                    <Link href="/service" className="theme-btn style-one" style={{ cursor: 'pointer' }}>
                                                        <span className="text-flip">
                                                            <span className="text">LEARN MORE</span>
                                                            <span className="text">LEARN MORE</span>
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </AnimatedItem>
                                    </div>
                                    <div className="col-lg-12">
                                        <AnimatedItem variant="fadeUp">
                                            <div className="agenko-card-item style-one mb-30">
                                                <div className="card-title">
                                                    <div className="sn-number">05</div>
                                                    <h3 className="title">Software Development</h3>
                                                </div>
                                                <div className="content">
                                                    <p>Whether it&apos;s a CRM, SaaS product, or a mobile app, we build scalable and secure <span>custom software development</span> tailored to your business needs.</p>
                                                </div>
                                                <div className="card-button">
                                                    <Link href="/service" className="theme-btn style-one" style={{ cursor: 'pointer' }}>
                                                        <span className="text-flip">
                                                            <span className="text">LEARN MORE</span>
                                                            <span className="text">LEARN MORE</span>
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </AnimatedItem>
                                    </div>
                                    <div className="col-lg-12">
                                        <AnimatedItem variant="fadeUp">
                                            <div className="agenko-card-item style-one mb-30">
                                                <div className="card-title">
                                                    <div className="sn-number">06</div>
                                                    <h3 className="title">Brand Identity</h3>
                                                </div>
                                                <div className="content">
                                                    <p>We design your brand from ground up — color palette, typography, messaging — to build a memorable and trustworthy <span>brand identity design</span>.</p>
                                                </div>
                                                <div className="card-button">
                                                    <Link href="/service" className="theme-btn style-one" style={{ cursor: 'pointer' }}>
                                                        <span className="text-flip">
                                                            <span className="text">LEARN MORE</span>
                                                            <span className="text">LEARN MORE</span>
                                                        </span>
                                                    </Link>
                                                </div>
                                            </div>
                                        </AnimatedItem>
                                    </div>
                                </div>
                            </AnimatedSection>
                        </div>
                    </section>
    );
};

export default Services2;
