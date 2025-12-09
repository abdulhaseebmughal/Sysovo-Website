import React from 'react';
import ProjectCard1 from '../Card/ProjectCard1';
import Link from 'next/link';

const Project1 = () => {
    return (
        <section className="agk-project pt-80 pb-80">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        
                        <div className="section-title text-center mb-50 pf_zoomIn">
                            <span className="sub-title">Complete Work</span>
                            <h2>Creative Projects We have <br/> Delivered To Client</h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-6 col-md-6">
                        <ProjectCard1
                            img="/assets/images/digital-agency/project/project1.svg"
                            cat1="Website"
                            cat2="Landing Page"
                            cat3="UI/UX"
                            title="Base - Brand Identity • Creative Post Design"
                            content="Sysovo crafted Base’s brand identity, social media for maximum engagement."
                        ></ProjectCard1>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <ProjectCard1
                            img="/assets/images/digital-agency/project/project2.svg"
                            cat1="Website"
                            cat2="Landing Page"
                            cat3="UI/UX"
                            title="Tailor Patches - Branding • Web Dev • Social Media"
                            content="Sysovo crafted Tailor Patches’ brand, website, and social media."
                        ></ProjectCard1>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <ProjectCard1
                            img="/assets/images/digital-agency/project/project3.svg"
                            cat1="Website"
                            cat2="Landing Page"
                            cat3="UI/UX"
                            title="Relegante - WordPress Development"
                            content="Sysovo created an elegant, clean, and fully responsive WordPress website."
                        ></ProjectCard1>
                    </div>
                    <div className="col-lg-6 col-md-6">
                        <ProjectCard1
                            img="/assets/images/digital-agency/project/project4.svg"
                            cat1="Website"
                            cat2="Landing Page"
                            cat3="UI/UX"
                            title="Gigi’s Matcha - Brand Identity Design"
                            content="Sysovo designed a fresh, modern, and premium brand identity for Gigi’s Matcha."
                        ></ProjectCard1>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-12 text-center mb-60 pf_fadeup">
                        <Link href="/project" className="theme-btn style-one">
                            <span className="text-flip">
                                <span className="text">View All</span>
                                <span className="text">View All</span>
                            </span>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Project1;