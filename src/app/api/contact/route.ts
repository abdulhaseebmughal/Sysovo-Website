import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import dbConnect from '@/lib/db';
import Contact from '@/models/Contact';

// Initialize Resend with API key
const resend = new Resend(process.env.RESEND_API_KEY || 're_AwZuB7QJ_NVYxhEwHMSJCZrDbtiX6A6QP');

// Email validation regex
const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Admin email template - Dark UI
const getAdminEmailTemplate = (name: string, email: string, subject: string, message: string) => {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
                    line-height: 1.6;
                    background: #0a0a0a;
                    margin: 0;
                    padding: 20px;
                }
                .container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: #1a1a1a;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.5);
                }
                .header {
                    background: linear-gradient(135deg, #CCFF00 0%, #a8d600 100%);
                    padding: 30px;
                    text-align: center;
                }
                .header h1 {
                    color: #000;
                    margin: 0;
                    font-size: 24px;
                    font-weight: 700;
                }
                .content {
                    padding: 30px;
                }
                .intro {
                    color: #e0e0e0;
                    margin-bottom: 25px;
                    font-size: 15px;
                }
                .info-box {
                    background: #252525;
                    padding: 18px;
                    margin: 12px 0;
                    border-left: 4px solid #CCFF00;
                    border-radius: 8px;
                }
                .label {
                    font-weight: 600;
                    color: #CCFF00;
                    font-size: 13px;
                    text-transform: uppercase;
                    letter-spacing: 0.5px;
                    margin-bottom: 8px;
                }
                .value {
                    color: #ffffff;
                    font-size: 15px;
                    line-height: 1.5;
                }
                .message-box {
                    background: #252525;
                    padding: 20px;
                    margin: 20px 0;
                    border-radius: 8px;
                    border: 1px solid #333;
                }
                .message-content {
                    color: #e0e0e0;
                    font-size: 15px;
                    line-height: 1.6;
                    white-space: pre-wrap;
                }
                .footer {
                    text-align: center;
                    padding: 20px;
                    background: #151515;
                    color: #888;
                    font-size: 12px;
                }
                .timestamp {
                    color: #CCFF00;
                    font-weight: 600;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>🔔 New Contact Form Submission</h1>
                </div>
                <div class="content">
                    <p class="intro">You have received a new message from your website contact form:</p>

                    <div class="info-box">
                        <div class="label">Name</div>
                        <div class="value">${name}</div>
                    </div>

                    <div class="info-box">
                        <div class="label">Email</div>
                        <div class="value">${email}</div>
                    </div>

                    <div class="info-box">
                        <div class="label">Subject</div>
                        <div class="value">${subject}</div>
                    </div>

                    <div class="message-box">
                        <div class="label">Message</div>
                        <div class="message-content">${message}</div>
                    </div>
                </div>
                <div class="footer">
                    <p>Sysovo Contact Form</p>
                    <p class="timestamp">Received: ${new Date().toLocaleString()}</p>
                </div>
            </div>
        </body>
        </html>
    `;
};

// User confirmation email template - Dark UI
const getUserEmailTemplate = (name: string) => {
    return `
        <!DOCTYPE html>
        <html>
        <head>
            <style>
                body {
                    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Arial, sans-serif;
                    line-height: 1.6;
                    background: #0a0a0a;
                    margin: 0;
                    padding: 20px;
                }
                .container {
                    max-width: 600px;
                    margin: 0 auto;
                    background: #1a1a1a;
                    border-radius: 12px;
                    overflow: hidden;
                    box-shadow: 0 4px 20px rgba(0,0,0,0.5);
                }
                .header {
                    background: linear-gradient(135deg, #CCFF00 0%, #a8d600 100%);
                    padding: 50px 30px;
                    text-align: center;
                }
                .header h1 {
                    color: #000;
                    margin: 0;
                    font-size: 28px;
                    font-weight: 700;
                }
                .content {
                    padding: 40px 30px;
                }
                .success-icon {
                    font-size: 70px;
                    text-align: center;
                    margin: 20px 0 30px;
                }
                .message {
                    background: #252525;
                    padding: 30px;
                    margin: 20px 0;
                    border-radius: 10px;
                    border: 1px solid #333;
                }
                .message h2 {
                    color: #CCFF00;
                    margin-top: 0;
                    font-size: 22px;
                }
                .message p {
                    color: #e0e0e0;
                    font-size: 15px;
                    line-height: 1.7;
                    margin: 15px 0;
                }
                .message strong {
                    color: #CCFF00;
                }
                .cta-button {
                    display: inline-block;
                    background: linear-gradient(135deg, #CCFF00 0%, #a8d600 100%);
                    color: #000;
                    padding: 16px 40px;
                    text-decoration: none;
                    border-radius: 8px;
                    font-weight: 700;
                    font-size: 16px;
                    margin: 25px 0 15px;
                    transition: transform 0.2s;
                }
                .footer {
                    text-align: center;
                    padding: 30px 20px;
                    background: #151515;
                }
                .footer-brand {
                    color: #CCFF00;
                    font-weight: 700;
                    font-size: 18px;
                    margin-bottom: 10px;
                }
                .footer-subtitle {
                    color: #888;
                    font-size: 13px;
                    margin: 5px 0 15px;
                }
                .footer-contact {
                    color: #999;
                    font-size: 14px;
                    margin: 10px 0;
                }
                .footer-contact a {
                    color: #CCFF00;
                    text-decoration: none;
                }
                .social-links {
                    text-align: center;
                    margin: 20px 0;
                }
                .social-links a {
                    color: #CCFF00;
                    text-decoration: none;
                    margin: 0 12px;
                    font-size: 14px;
                    font-weight: 600;
                }
                .social-links a:hover {
                    text-decoration: underline;
                }
                .disclaimer {
                    font-size: 11px;
                    color: #666;
                    margin-top: 20px;
                }
            </style>
        </head>
        <body>
            <div class="container">
                <div class="header">
                    <h1>Thank You for Contacting Sysovo!</h1>
                </div>
                <div class="content">
                    <div class="success-icon">✅</div>

                    <div class="message">
                        <h2>Hi ${name},</h2>
                        <p>Thank you for reaching out to us! We have successfully received your message.</p>
                        <p><strong>Our team will review your inquiry and respond within 24 hours.</strong></p>
                        <p>In the meantime, feel free to explore our services and learn more about how we can help grow your business.</p>

                        <div style="text-align: center;">
                            <a href="https://sysovo.com" class="cta-button">Visit Our Website</a>
                        </div>
                    </div>
                </div>
                <div class="footer">
                    <div class="footer-brand">Sysovo</div>
                    <div class="footer-subtitle">Digital Marketing & Web Development Solutions</div>
                    <div class="footer-contact">
                        📧 <a href="mailto:info@sysovo.com">info@sysovo.com</a>
                    </div>
                    <div class="footer-contact">
                        📞 +1 (289) 236-8271
                    </div>

                    <div class="social-links">
                        <a href="https://www.facebook.com/profile.php?id=61579279917169">Facebook</a>
                        <a href="https://www.instagram.com/sysovo__/">Instagram</a>
                        <a href="https://www.linkedin.com/company/sysovo">LinkedIn</a>
                    </div>

                    <p class="disclaimer">
                        This is an automated confirmation email. Please do not reply to this message.
                    </p>
                </div>
            </div>
        </body>
        </html>
    `;
};

export async function POST(request: NextRequest) {
    try {
        const body = await request.json();
        const { name, email, subject, message } = body;

        // Validation
        if (!name || !email || !subject || !message) {
            return NextResponse.json(
                { success: false, message: 'All fields are required.' },
                { status: 400 }
            );
        }

        if (!emailRegex.test(email)) {
            return NextResponse.json(
                { success: false, message: 'Invalid email address.' },
                { status: 400 }
            );
        }

        // Return success immediately to user (instant response)
        const response = NextResponse.json(
            {
                success: true,
                message: 'Your message has been sent successfully! Check your email for confirmation.'
            },
            { status: 200 }
        );

        // Process DB and emails in background (non-blocking)
        setImmediate(async () => {
            // Save to MongoDB
            try {
                await dbConnect();
                await Contact.create({ name, email, subject, message });
                console.log('✅ Data saved to MongoDB');
            } catch (error) {
                console.error('❌ Database Error:', error);
            }

            // Send emails using Resend (much faster than Nodemailer!)
            try {
                // Send both emails in parallel
                await Promise.allSettled([
                    // Admin notification email - sent to smallspacefinds@gmail.com
                    resend.emails.send({
                        from: 'Sysovo Contact Form <onboarding@resend.dev>',
                        to: 'smallspacefinds@gmail.com',
                        subject: `New Contact Form: ${subject}`,
                        html: getAdminEmailTemplate(name, email, subject, message),
                        reply_to: email,
                    }).then(() => console.log('✅ Admin email sent to smallspacefinds@gmail.com via Resend'))
                      .catch((err) => console.error('❌ Admin email failed:', err)),

                    // User confirmation email - sent to the email user entered in form
                    resend.emails.send({
                        from: 'Sysovo <onboarding@resend.dev>',
                        to: email,
                        subject: 'Thank you for contacting Sysovo - We received your message!',
                        html: getUserEmailTemplate(name),
                    }).then(() => console.log(`✅ User confirmation email sent to ${email} via Resend`))
                      .catch((err) => console.error('❌ User email failed:', err))
                ]);
            } catch (emailError) {
                console.error('❌ Email sending error:', emailError);
            }
        });

        return response;

    } catch (error) {
        console.error('❌ Contact form error:', error);

        return NextResponse.json(
            {
                success: false,
                message: 'An error occurred. Please try again or contact us directly at info@sysovo.com'
            },
            { status: 500 }
        );
    }
}
