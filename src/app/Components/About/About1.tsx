import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const About1 = () => {
    return (
        <section className="agk-about pt-130 pb-80">
        <div className="container">
            <div className="row">
                <div className="col-xl-7">
                    
                    <div className="agk-content-box style-one mb-50 pf_fadeup">
                        <div className="section-title mb-20">
                            <span className="sub-title">About us</span>
                            <h2>Real digital transformation starts here with Sysovo!</h2>
                        </div>
                        <p>Sysovo is a full-service digital solutions agency committed to helping businesses grow online. We specialize in SEO, web development, Software Solutions, brand strategy and result-driven digital experiences designed to elevate your business in the modern market.</p>

                        <div className="mb-30">
                            <h5 style={{color: 'var(--primary-color)', marginBottom: '10px'}}>Our Vision</h5>
                            <p>Redefine digital marketing by combining technology, creativity, and data-driven strategy.</p>
                        </div>

                        <div className="mb-30">
                            <h5 style={{color: 'var(--primary-color)', marginBottom: '10px'}}>Our Mission</h5>
                            <p>To empower brands and scale businesses by delivering scalable and stunning digital marketing services.</p>
                        </div>

                        <div className="mb-30">
                            <h5 style={{color: 'var(--primary-color)', marginBottom: '10px'}}>Core Values</h5>
                            <ul className="check-list style-one">
                                <li><i className="bi bi-check2-circle"></i>Innovation</li>
                                <li><i className="bi bi-check2-circle"></i>Integrity</li>
                                <li><i className="bi bi-check2-circle"></i>Impact</li>
                                <li><i className="bi bi-check2-circle"></i>Inclusion</li>
                            </ul>
                        </div>

                        <div className="agk-button mb-30">
                            <Link href="/contact" className="theme-btn style-one">
                                <span className="text-flip">
                                    <span className="text">REQUEST A STRATEGY CALL</span>
                                    <span className="text">REQUEST A STRATEGY CALL</span>
                                </span>
                            </Link>
                        </div>
                    </div>
                </div>
                <div className="col-xl-5">
                    
                    <div className="agk-image-box style-one mb-50 pf_fadeup">
                        <div className="agk-image">
                        <Image src="/assets/images/digital-agency/about/about1.jpg" alt="img" width={440} height={532}   />
                        </div>
                        <div className="agenko-experince-box style-one">
                            <h2><span>10</span>+</h2>
                            <p>Years of Combined Experience</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>
    );
};

export default About1;