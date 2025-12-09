import Link from 'next/link';
import React from 'react';

const ProjectCard1 = ({img,cat1,cat2,cat3,title,content} : any ) => {
    return (
        <div className="agenko-project-item style-two mb-60 pf_fadeup">
        <div className="thumbnail">
            <img src={img} alt="Project Image" />
            <div className="hover-content">
                <div className="project-categories" style={{
                    display: 'flex',
                    gap: '10px',
                    flexWrap: 'wrap'
                }}>
                    <a href="#" style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '50px',
                        padding: '8px 20px',
                        color: '#ffffff',
                        fontSize: '14px',
                        fontWeight: '500',
                        textDecoration: 'none',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        transition: 'all 0.3s ease'
                    }}>{cat1}</a>
                    <a href="#" style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '50px',
                        padding: '8px 20px',
                        color: '#ffffff',
                        fontSize: '14px',
                        fontWeight: '500',
                        textDecoration: 'none',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        transition: 'all 0.3s ease'
                    }}>{cat2}</a>
                    <a href="#" style={{
                        background: 'rgba(255, 255, 255, 0.1)',
                        backdropFilter: 'blur(10px)',
                        WebkitBackdropFilter: 'blur(10px)',
                        border: '1px solid rgba(255, 255, 255, 0.2)',
                        borderRadius: '50px',
                        padding: '8px 20px',
                        color: '#ffffff',
                        fontSize: '14px',
                        fontWeight: '500',
                        textDecoration: 'none',
                        boxShadow: '0 4px 6px rgba(0, 0, 0, 0.1)',
                        transition: 'all 0.3s ease'
                    }}>{cat3}</a>
                </div>
            </div>
        </div>
        <div className="content">
            <h4 className="title"><Link href="/project/project-details">{title}</Link></h4>
            <p>{content}</p>
        </div>
    </div>
    );
};

export default ProjectCard1;