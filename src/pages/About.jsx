import React from 'react';
import '../assets/css/global.css';

function About({ USER_INFORM }) {
    const {USER_NAME, USER_ROLE, USER_UNIVERSITY} = USER_INFORM;
    return (
        <section className="section about-box">
            <h2 className="section-title">About Me</h2>
            <p className="text">
                My name is <span className="highlight">{USER_NAME}</span>, and I am a <span className="highlight"> Software Engineering student</span> at  <span className="highlight"> BELTEI International University</span>. 
            </p>
            <p className="text">
                I gained practical experience as a software developer intern at <span className="highlight"> WINTECH Software Development Company</span>, where I contributed to developing an educational management system using Laravel. This internship strengthened my skills in web development, system design, and working in a professional development environment. 
            </p>
            <p className="text">
                I am eager to apply my knowledge and technical expertise in a Software Engineering role. With a strong foundation in software development, web application design, and system implementation along with a commitment to continuous learning I am confident in my ability to contribute effectively to your team.
            </p>
            <p className="text">
                I look forward to the opportunity to grow and support the success of your software projects.
            </p>
        </section>
    );
}

export default About;