"use client"
import React, { useEffect, useState } from 'react';


const Faq3 = () => {

       const faqContent = [
            {title:'What digital marketing services does Sysovo offer?', content:'Sysovo provides SEO, content marketing, social media marketing, PPC, and full-service digital advertising.'},
            {title:'Do you provide custom software development?', content:'Yes, we build custom software, web applications, mobile apps, and automation tools tailored to your business.'},
            {title:'What type of websites can you develop?', content:'We develop responsive websites, e-commerce sites, web applications, and CMS-based platforms using modern technologies.'},
            {title:'How long does SEO take to deliver results?', content:'Typically, SEO results start to show in 3 to 6 months, depending on competition, content, and website structure.'},
            {title:'How does Sysovo measure the success of its digital marketing campaigns?', content:'We measure success using metrics like organic traffic, keyword rankings, conversions, ROI, and engagement through Google Analytics and other tools.'},
            {title:'Can you handle both web development and digital marketing under one roof?', content:'Yes, we are a full-service digital solutions agency combining web development, SEO, software solutions, and branding.'},
            {title:'Will my website or app work well on mobile devices?', content:'Absolutely. All our websites and applications are built to be mobile-responsive for optimal user experience.'},
            {title:'How do you build brand identity and graphic design?', content:' We design logos, visual assets, color palettes, typography, and full brand identity systems to create a cohesive and memorable brand.'},
            {title:'What is SEVO & SEOe (Search Everywhere Optimization)?', content:' SEVO is a strategy that optimizes your content for visibility not only on search engines but also on AI platforms and all browsers.'},
            {title:'Can Sysovo help startups and small businesses?', content:'Yes, our services are scalable to accommodate startups and small businesses, helping them grow efficiently.'},
            {title:'Do you provide SEO services?', content:'Yes, we provide comprehensive SEO services including on-page optimization, technical SEO, content strategy, keyword research, link building, and local SEO to improve your search engine rankings.'},
            {title:'What technologies and frameworks do you use for development?', content:' We use modern stacks (React, Node.js, Next.js etc.), CMS platforms, and cloud technologies to build fast, scalable, and secure solutions.'},
            {title:'How are your SEO services different from other digital marketing agencies?', content:'We combine technical SEO, content strategy, link building, and SEVO to deliver a comprehensive approach that drives long-term business growth.'},
            {title:'How frequently do you report on campaign performance?', content:' We provide regular performance reports monthly or quarterly with insights on traffic, rankings, and ROI.'},
            {title:'How can I get started with Sysovo?', content:' You can begin by contacting us through our website or email. We will discuss your goals, audit your current setup, and propose a customized strategy.'},
            {title:'What programming languages and frameworks do you use?', content:'Sysovo use modern technologies such as JavaScript, Python framework Django, PHP, Node.js, React, and .NET depending on project requirements.'},
          ];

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

          // Split FAQs into two columns
          const leftColumn = faqContent.slice(0, 8);
          const rightColumn = faqContent.slice(8);

    return (
        <section className="agenko-faqs pt-80 pb-80">
            <div className="container">
                <div className="row">
                    <div className="col-lg-12">
                        <div className="section-title text-center mb-50 pf_fadeup">
                            <span className="sub-title">FAQ&apos;s</span>
                            <h2>Frequently Asked Questions</h2>
                            <p className="mt-3">Find answers to common questions about Sysovo&apos;s services, process, and how we can help your business grow.</p>
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-lg-6">
                        <div className="agenko-accordion" id="accordionLeft">
                        {leftColumn.map((item, index) => (
                            <div key={index} className={`agenko-accordion-item mb-20 pf_fadeup ${index === openItemIndex ? "active" : "" }`} >
                                <div onClick={() => handleItemClick(index)} className="accordion-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer'}}>
                                    <h6 className="accordion-title" style={{margin: 0}}>
                                    {item.title}
                                    </h6>
                                    <i className={`bi ${index === openItemIndex ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                <div className="accordion-collapse accordion-content">
                                    <div className="accordion-content">
                                        <p>{item.content}</p>
                                    </div>
                                </div>
                            </div>
                             ))}
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <div className="agenko-accordion" id="accordionRight">
                        {rightColumn.map((item, index) => {
                            const actualIndex = index + 8;
                            return (
                            <div key={actualIndex} className={`agenko-accordion-item mb-20 pf_fadeup ${actualIndex === openItemIndex ? "active" : "" }`} >
                                <div onClick={() => handleItemClick(actualIndex)} className="accordion-header" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer'}}>
                                    <h6 className="accordion-title" style={{margin: 0}}>
                                    {item.title}
                                    </h6>
                                    <i className={`bi ${actualIndex === openItemIndex ? 'bi-chevron-up' : 'bi-chevron-down'}`}></i>
                                </div>
                                <div className="accordion-collapse accordion-content">
                                    <div className="accordion-content">
                                        <p>{item.content}</p>
                                    </div>
                                </div>
                            </div>
                             )})}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Faq3;
