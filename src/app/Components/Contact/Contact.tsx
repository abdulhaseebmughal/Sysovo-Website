'use client';

import Image from 'next/image';
import React, { useState } from 'react';

interface FormData {
    name: string;
    email: string;
    subject: string;
    message: string;
}

const Contact = () => {
    const [formData, setFormData] = useState<FormData>({
        name: '',
        email: '',
        subject: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [responseMessage, setResponseMessage] = useState('');
    const [messageType, setMessageType] = useState<'success' | 'error' | ''>('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        // Prevent double submission
        if (isSubmitting) return;

        setIsSubmitting(true);
        setResponseMessage('');
        setMessageType('');

        try {
            const response = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(formData),
            });

            const data = await response.json();

            if (data.success) {
                setMessageType('success');
                setResponseMessage(data.message);
                // Reset form
                setFormData({
                    name: '',
                    email: '',
                    subject: '',
                    message: ''
                });

                // Auto-hide success message after 5 seconds
                setTimeout(() => {
                    setResponseMessage('');
                }, 5000);
            } else {
                setMessageType('error');
                setResponseMessage(data.message);
            }
        } catch (error) {
            setMessageType('error');
            setResponseMessage('Network error. Please check your connection and try again.');
            console.error('Form submission error:', error);
        } finally {
            // Re-enable button immediately for better UX
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <section className="agenko-contact pt-130 pb-80">
                <div className="container">
                    <div className="row">
                        <div className="col-lg-5">

                            <div className="contact-info-wrapper mb-50 pf_fadeup">
                                <div className="shape"><span><Image src="/assets/images/pages/shape/world.png" alt="img" width={306} height={647} /></span></div>
                                <ul>
                                    <li>
                                        <div className="phone"><a href="tel:+12892368271">+1 (289) 236-8271</a></div>
                                    </li>
                                    <li>

                                        <div className="agenko-info-box">
                                            <div className="content">
                                                <h3>Address</h3>
                                                <p>Plot # 45C, 3rd Floor, Zulfiqar Commercial Street 1, Phase VIII DHA, Karachi, Pakistan</p>
                                            </div>
                                        </div>
                                    </li>
                                    <li>

                                        <div className="agenko-info-box">
                                            <div className="content">
                                                <h3>Email</h3>
                                                <p><a href="mailto:info@sysovo.com">info@sysovo.com</a></p>
                                                <p><a href="mailto:contact@sysovo.com">contact@sysovo.com</a></p>
                                            </div>
                                        </div>
                                    </li>
                                    <li>

                                        <div className="agenko-info-box">
                                            <div className="content">
                                                <h3>Follow</h3>
                                                <div className="social-link">
                                                    <a href="https://www.facebook.com/profile.php?id=61579279917169" target="_blank" rel="noopener noreferrer"><i className="bi bi-facebook"></i></a>
                                                    <a href="https://www.instagram.com/sysovo__/" target="_blank" rel="noopener noreferrer"><i className="bi bi-instagram"></i></a>
                                                    <a href="https://www.linkedin.com/company/sysovo" target="_blank" rel="noopener noreferrer"><i className="bi bi-linkedin"></i></a>
                                                </div>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                        <div className="col-lg-7">

                            <div className="agenko-content-box mb-50 pf_fadeup">
                                <div className="section-title mb-20">
                                    <span className="sub-title">Get In Touch</span>
                                    <h2>Get started and grow your business now.</h2>
                                </div>
                                <p className="mb-20">Start today to unlock opportunities and drive your business toward success.</p>
                                <form className="agenko-contact-form style-one" onSubmit={handleSubmit}>
                                    <div className="row">
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <input
                                                    type="text"
                                                    className="form_control"
                                                    placeholder="Name"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={isSubmitting}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-6">
                                            <div className="form-group">
                                                <input
                                                    type="email"
                                                    className="form_control"
                                                    placeholder="Email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={isSubmitting}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-md-12">
                                            <div className="form-group">
                                                <input
                                                    type="text"
                                                    className="form_control"
                                                    placeholder="Subject"
                                                    name="subject"
                                                    value={formData.subject}
                                                    onChange={handleChange}
                                                    required
                                                    disabled={isSubmitting}
                                                />
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <textarea
                                                className="form_control"
                                                rows={5}
                                                placeholder="Message"
                                                name="message"
                                                value={formData.message}
                                                onChange={handleChange}
                                                required
                                                disabled={isSubmitting}
                                            ></textarea>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className="form-group">
                                                <button
                                                    type="submit"
                                                    className="theme-btn"
                                                    disabled={isSubmitting}
                                                >
                                                    {isSubmitting ? 'Sending...' : 'Send Message'}
                                                </button>
                                            </div>
                                        </div>
                                        <div className="col-lg-12">
                                            <div className={`form-message ${messageType}`}>
                                                {responseMessage && (
                                                    <div style={{
                                                        padding: '15px',
                                                        borderRadius: '5px',
                                                        marginTop: '10px',
                                                        backgroundColor: messageType === 'success' ? '#d4edda' : '#f8d7da',
                                                        color: messageType === 'success' ? '#155724' : '#721c24',
                                                        border: `1px solid ${messageType === 'success' ? '#c3e6cb' : '#f5c6cb'}`
                                                    }}>
                                                        {responseMessage}
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="agenko-map">

                <div className="map-box" data-aos="fade-up" data-aos-duration="1300">
                    <iframe
                        src="https://www.google.com/maps?q=Sysovo,+Plot+45C,+3rd+Floor,+Zulfiqar+Commercial+Street+1,+Phase+VIII+DHA,+Karachi,+Pakistan&output=embed&z=16"
                        width="100%"
                        height="450"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title="Sysovo Office Location - Plot 45C, 3rd Floor, Zulfiqar Commercial Street 1, Phase VIII DHA, Karachi, Pakistan"
                    ></iframe>
                </div>
            </section>
        </div>
    );
};

export default Contact;