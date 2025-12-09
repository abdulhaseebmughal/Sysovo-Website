"use client"
import React from 'react';

const TechMarquee = () => {
    const techStack = [
        { name: 'React', icon: 'fa-brands fa-react', color: '#61DAFB' },
        { name: 'Next.js', icon: 'fa-brands fa-node-js', color: '#000000' },
        { name: 'TypeScript', icon: 'fa-brands fa-js', color: '#3178C6' },
        { name: 'JavaScript', icon: 'fa-brands fa-js-square', color: '#F7DF1E' },
        { name: 'Node.js', icon: 'fa-brands fa-node', color: '#339933' },
        { name: 'Python', icon: 'fa-brands fa-python', color: '#3776AB' },
        { name: 'HTML5', icon: 'fa-brands fa-html5', color: '#E34F26' },
        { name: 'CSS3', icon: 'fa-brands fa-css3-alt', color: '#1572B6' },
        { name: 'Sass', icon: 'fa-brands fa-sass', color: '#CC6699' },
        { name: 'Bootstrap', icon: 'fa-brands fa-bootstrap', color: '#7952B3' },
        { name: 'Git', icon: 'fa-brands fa-git-alt', color: '#F05032' },
        { name: 'GitHub', icon: 'fa-brands fa-github', color: '#181717' },
        { name: 'Docker', icon: 'fa-brands fa-docker', color: '#2496ED' },
        { name: 'AWS', icon: 'fa-brands fa-aws', color: '#FF9900' },
        { name: 'Figma', icon: 'fa-brands fa-figma', color: '#F24E1E' },
        { name: 'WordPress', icon: 'fa-brands fa-wordpress', color: '#21759B' },
        { name: 'Laravel', icon: 'fa-brands fa-laravel', color: '#FF2D20' },
        { name: 'Angular', icon: 'fa-brands fa-angular', color: '#DD0031' },
        { name: 'Vue.js', icon: 'fa-brands fa-vuejs', color: '#4FC08D' },
        { name: 'PHP', icon: 'fa-brands fa-php', color: '#777BB4' },
    ];

    return (
        <section className="tech-marquee-section">
            <style jsx>{`
                .tech-marquee-section {
                    background: #1a1a1a;
                    padding: 25px 0;
                    overflow: hidden;
                }
                .marquee-container {
                    display: flex;
                    overflow: hidden;
                }
                .marquee-content {
                    display: flex;
                    animation: marquee 30s linear infinite;
                }
                .marquee-container:hover .marquee-content {
                    animation-play-state: paused;
                }
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .tech-item {
                    display: flex;
                    align-items: center;
                    gap: 10px;
                    padding: 0 40px;
                    white-space: nowrap;
                    transition: all 0.3s ease;
                }
                .tech-item i {
                    font-size: 36px;
                    color: #ffffff;
                    transition: color 0.3s ease;
                }
                .tech-item span {
                    font-size: 16px;
                    font-weight: 500;
                    color: #ffffff;
                    opacity: 0.8;
                }
                .tech-item:hover i {
                    color: var(--hover-color);
                }
                .tech-item:hover span {
                    opacity: 1;
                }
            `}</style>
            <div className="marquee-container">
                <div className="marquee-content">
                    {techStack.map((tech, index) => (
                        <div
                            key={index}
                            className="tech-item"
                            style={{ '--hover-color': tech.color } as React.CSSProperties}
                        >
                            <i className={tech.icon}></i>
                            <span>{tech.name}</span>
                        </div>
                    ))}
                    {techStack.map((tech, index) => (
                        <div
                            key={`duplicate-${index}`}
                            className="tech-item"
                            style={{ '--hover-color': tech.color } as React.CSSProperties}
                        >
                            <i className={tech.icon}></i>
                            <span>{tech.name}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default TechMarquee;
