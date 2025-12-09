import Image from 'next/image';
import Link from 'next/link';
import React from 'react';

const Services4 = () => {

    const serviceContent = [
        { 
            img: '/assets/images/pages/service/web-development.svg', 
            title: 'Website  Development', 
            content: 'We create custom, responsive, and SEO-optimized websites using modern frameworks like WordPress, React, Next.js, and Shopify to maximize your online performance.' 
        },

        { 
            img: '/assets/images/pages/service/software-development.svg', 
            title: 'Software Development', 
            content: 'Whether it&apos;s a CRM, SaaS product, or mobile app, we build scalable and secure custom software solutions tailored to your specific business needs.' 
        },

        { 
            img: '/assets/images/pages/service/Social-Media.svg', 
            title: 'Social Media Marketing',    
            content: 'We run result-oriented social media strategies, combining engaging content marketing and targeted paid campaigns to effectively grow your online community.' 
        },
            
        { 
            img: '/assets/images/pages/service/SEVO.svg', 
            title: 'SEO & SEVO Solutions', 
            content: 'Dominate search with next-gen SEO. We deliver advanced optimization, strategic link building, and SEVO to boost visibility across search engines and AI platforms.' 
        },

        { 
            img: '/assets/images/pages/service/Graphic-Design.svg', 
            title: 'Logo & Brand Identity', 
            content: 'We craft complete brand identities from logo design and visual assets to color palettes and typography that tell your story and strengthen your brand presence.' 
        },
    ];

    return (
        <section className="agk-services" style={{ paddingBottom: '80px' }}>
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-title text-center pf_zoomIn" style={{ marginBottom: '60px' }}>
                            <span className="sub-title">Our Service</span>
                            <h2>Top Services We Offer</h2>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-12">
                        {serviceContent.map((item, i) => (
                            <div key={i} className="agenko-card-item style-two pf_fadeup" style={{ marginBottom: i === serviceContent.length - 1 ? '0' : '30px' }}>
                                <div className="thumbnail" style={{
                                    width: '320px',
                                    height: '120px',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    overflow: 'hidden',
                                    position: 'relative'
                                }}>
                                    <Image
                                        src={item.img}
                                        alt="img"
                                        width={320}
                                        height={120}
                                        style={{
                                            width: '320px !important',
                                            height: '120px !important',
                                            objectFit: 'cover',
                                            objectPosition: 'center'
                                        }}
                                    />
                                </div> 
                                <div className="card-title">
                                    <h2><Link href="/service/service-details">{item.title}</Link></h2>
                                </div>
                                <div className="content">
                                    <p>{item.content}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Services4;