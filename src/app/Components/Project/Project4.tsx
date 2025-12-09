import React from 'react';
import ProjectCard3 from '../Card/ProjectCard3';

const Project4 = () => {
    return (
        <section className="agenko-project pt-130 pb-100">
            <div className="container-fluid">
                <div className="row">
                    {/* Left Column */}
                    <div className="col-lg-6 col-md-12">
                        <div className="row">
                            {/* 1 - Large */}
                            <div className="col-lg-12 d-none d-lg-block">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project1.png"
                                    title="Web Design"
                                    content="Creative Javanese a Lead Designer & Mobile"
                                />
                            </div>

                            {/* 2 - Two Small */}
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project2.jpg"
                                    title="Brand Identity"
                                    content="Sysovo designed a fresh, modern, and premium brand identity for Gigi's Matcha."
                                />
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project3.jpg"
                                    title="Brand Identity & Social Style"
                                    content="Sysovo created a modern and professional brand identity for an aesthetic clinic."
                                />
                            </div>

                            {/* 3 - Large */}
                            <div className="col-lg-12 d-none d-lg-block">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project4.jpg"
                                    title="Brand Identity"
                                    content="Sysovo crafted a premium brand identity for a luxury scented candles brand."
                                />
                            </div>

                            {/* 4 - Two Small */}
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project10.jpg"
                                    title="WordPress Development"
                                    content="Sysovo built a responsive SEO-optimized WordPress website for PLCsmart."
                                />
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project11.jpg"
                                    title="WordPress Development"
                                    content="Sysovo built a responsive, SEO-optimized WordPress website for Fortis."
                                />
                            </div>
                        </div>
                    </div>

                    {/* Right Column */}
                    <div className="col-lg-6 col-md-12">
                        <div className="row">
                            {/* 1 - Two Small */}
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project5.jpg"
                                    title="WordPress Development & Social Style"
                                    content="Sysovo created a responsive, SEO-friendly WordPress site and managed social media for Small Space Finds."
                                />
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project6.jpg"
                                    title="WordPress Development"
                                    content="Sysovo created an elegant, clean, and fully responsive WordPress website for Relegante. "
                                />
                            </div>

                            {/* 2 - Large */}
                            <div className="col-lg-12 d-none d-lg-block">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project7.jpg"
                                    title="Web Development"
                                    content="Sysovo built Tailor Patches SEO-optimized brand and social media with a website on latest technologies."
                                />
                            </div>

                            {/* 3 - Two Small */}
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project9.jpg"
                                    title="Logo Designing & Social Style"
                                    content="Sysovo designed Medic's professional logo and social media post designs."
                                />
                            </div>
                            <div className="col-lg-6 col-md-12 col-sm-12">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project12.jpg"
                                    title="Brand Identity"
                                    content="Sysovo designed Kitchen Krave's professional brand identity and visual branding."
                                />
                            </div>

                            {/* 4 - Large */}
                            <div className="col-lg-12 d-none d-lg-block">
                                <ProjectCard3
                                    img="/assets/images/pages/project/project8.jpg"
                                    title="WordPress Development • Social Style • SEO"
                                    content="Sysovo developed Base’s SEO-friendly WordPress website, social media post designs, and brand visuals for car detailing."
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Project4;
