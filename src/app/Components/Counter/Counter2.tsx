"use client"
import React from 'react';

const Counter2 = () => {
    const stats = [
        { number: '100+', label: 'Projects Delivered' },
        { number: '99%', label: 'Client Satisfaction Rate' },
        { number: '10+', label: 'Years Combined Experience' },
    ];

    return (
        <section className="agenko-counter pt-60 pb-60" style={{background: 'var(--gray-dark)'}}>
            <div className="container">
                <div className="row justify-content-center">
                    {stats.map((stat, index) => (
                        <div key={index} className="col-lg-4 col-md-4 col-sm-6">
                            <div className="counter-item text-center mb-30 pf_fadeup">
                                <h2 style={{color: 'var(--primary-color)', fontSize: '48px', fontWeight: '700', marginBottom: '10px'}}>{stat.number}</h2>
                                <p style={{color: 'var(--white-color)', fontSize: '16px', margin: 0}}>{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Counter2;
