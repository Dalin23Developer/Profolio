import React from 'react';
import '../assets/css/global.css';
import { Mail, Github, Linkedin, Phone, Send, Facebook, Globe } from 'lucide-react';

const contactLinks = [
    { 
        label: "Email Address",
        value: "lin280454@gmail.com",
        href: "mailto:lin280454@gmail.com",
        icon: Mail,
        colorClass: "contact-red",
        type: "email"
    },
    { 
        label: "Mobile & Phone",
        value: "0715087086",
        href: "tel:0715087086",
        icon: Phone,
        colorClass: "contact-lime",
        type: "phone"
    },
    { 
        label: "Telegram Handle",
        value: "0715087086",
        href: "https://t.me/0715087086",
        icon: Send,
        colorClass: "contact-sky",
        type: "link"
    },
    { 
        label: "Professional Network",
        value: "LinkedIn Profile",
        href: "https://www.linkedin.com/in/la-dalin-b88829393/",
        icon: Linkedin,
        colorClass: "contact-blue",
        type: "link"
    },
    { 
        label: "Code Portfolio",
        value: "GitHub Repository",
        href: "https://github.com/Dalin23Developer",
        icon: Github,
        colorClass: "contact-gray",
        type: "link"
    },
    { 
        label: "Social Media",
        value: "Facebook Profile",
        href: "https://web.facebook.com/sok.lin.939283",
        icon: Facebook,
        colorClass: "contact-facebook",
        type: "link"
    },
];

function Contact() {
    return (
        <section id="contact" className="section contact-box container p-4">
            <div className="contact-header text-center mb-5 p-4">
                <h2 className="contact-title">Contact Me</h2>
            </div>
            {/* Contact Grid */}
            <div className="row g-4">
                {contactLinks.map((link, index) => (
                    <div className="col-12 col-md-6 col-xl-4" key={index}>
                        <a
                            href={link.href}
                            target={link.type === "link" ? "_blank" : "_self"}
                            rel={link.type === "link" ? "noopener noreferrer" : undefined}
                            className={`contact-item ${link.colorClass} d-flex align-items-center p-4 rounded shadow-sm`}
                        >
                            <div className="contact-icon me-3 d-flex align-items-center justify-content-center">
                                <link.icon className="icon-size" />
                            </div>

                            <div className="flex-grow-1 overflow-hidden">
                                <div className="contact-label small">{link.label}</div>
                                <div className="contact-value fw-bold text-truncate">{link.value}</div>
                            </div>

                            <Globe className="contact-globe ms-auto" />
                        </a>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Contact;
