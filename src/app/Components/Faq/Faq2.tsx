"use client"
import React, { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const Faq2 = () => {

       const faqContent = [
            {title:'What digital and software solutions does Sysovo offer?', content:'We provide a full suite of digital and software solutions including SEO, digital marketing, web development, branding, and custom software development tailored to your business needs.'},
            {title:'How can digital marketing help my business grow?', content:'Digital marketing increases your online visibility, brings targeted traffic, improves brand awareness, and drives long-term business growth through strategic SEO and performance-based campaigns.'},
            {title:'Do you offer custom software development?', content:'Yes, We develop custom software solutions such as management systems, automation tools, cloud-based apps, and mobile applications designed to streamline your operations.'},
            {title:'What makes your web development services different?', content:'Our web development focuses on speed, responsiveness, UI/UX design, SEO-friendly structure, and conversion-driven layouts that help businesses perform better online.'},
            {title:' How long does SEO take to show results?', content:'SEO results typically take 3-6 months depending on competition, keyword difficulty, website health, and content quality. However, improvements in visibility often begin much earlier.'},
            {title:'Can sysovo manage both marketing and development for my brand?', content:'Absolutely, Sysovo offers an all-in-one solution digital marketing, web development, and software solutions under one roof to keep your business consistent and scalable.'},
            {title:'Do you work with startups and small businesses?', content:'Yes, Our digital and software services are scalable, making them suitable for startups and growing small businesses looking for affordable yet professional solutions.'},
            {title:'How do you measure success in digital marketing?', content:'We track KPIs like organic traffic, keyword rankings, conversions, ROI, engagement, and user behavior using tools like Google Analytics and Search Console.'},
            {title:'Why should I choose Sysovo over other agencies?', content:'Sysovo provides reliable communication, transparent processes, expert teams, result-driven strategies, and customized solutions designed to actually grow your business.'},
            {title:' How can I get started with Sysovo?', content:'You can contact us through our website or email. We’ll review your goals, discuss your project, and build a tailored plan based on your digital and software needs.'},
            
          ];

          const accordionContentRef = useRef(null);
          const [openItemIndex, setOpenItemIndex] = useState(-1);
          const [firstItemOpen, setFirstItemOpen] = useState(true);

          const handleItemClick = (index: number) => {
            if (index === openItemIndex) {
              setOpenItemIndex(-1);
            } else {
              setOpenItemIndex(index);
            }
          };
          useEffect(() => {
            if (firstItemOpen) {
              setOpenItemIndex(0);
              setFirstItemOpen(false);
            }
          }, [firstItemOpen]);

    return (
        <section className="agenko-faqs pt-80 pb-80">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-title text-center mb-50 pf_fadeup">
                            <span className="sub-title">FAQ&apos;s</span>
                            <h2>Got Questions? We&apos;ve Got Answers</h2>
                        </div>
                    </div>
                </div>
                <div className="row align-items-center">
                    <div className="col-lg-6">
                        <div className="faq-image mb-40 pf_fadeup">
                            <Image src="/assets/images/digital-agency/faq/faq.svg" alt="FAQ" width={600} height={500} className="rounded-3" />
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="agenko-accordion mb-30" id="accordionOne">
                        {faqContent.map((item, index) => (
                            <div key={index} className={`agenko-accordion-item mb-20 pf_fadeup ${index === openItemIndex ? "active" : "" }`} >
                                <div onClick={() => handleItemClick(index)} className="accordion-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer'}}>
                                    <h6 className="accordion-title" style={{margin: 0}}>
                                    {item.title}
                                    </h6>
                                    <i className={`bi ${index === openItemIndex ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                <div ref={accordionContentRef} className="accordion-collapse accordion-content">
                                    <div className="accordion-content">
                                        <p>{item.content}</p>
                                    </div>
                                </div>
                            </div>
                             ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq2;