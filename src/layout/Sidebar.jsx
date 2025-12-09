import React, { Component, use, useState } from 'react'
import { X, Home, User, Lightbulb, Briefcase, Mail } from 'lucide-react'
import '../assets/css/layout.css'
import { NavItem } from '../components/GeneralComponent'
import { useNavigate } from 'react-router-dom'

const Sidebar = ({menu, onClick, USER_INFORM}) => {

    const [menuActive, setmenuActive] = useState("home");
    const USER_LINKEDIN_URL = "https://www.linkedin.com/in/la-dalin-b88829393/";
    const USER_GITHUB_URL = "https://github.com/Dalin23Developer";
    const navigate = useNavigate();
    const {USER_NAME, USER_POSITION, USER_ROLE, USER_UNIVERSITY, USER_EMAIL, USER_PHONE} = USER_INFORM;

    const handleActive = (slugActive) => {
        navigate(`/${slugActive}`);
        setmenuActive(slugActive);
    }

    return (
        <div className={`sidebar py-1 overflow-hidden ${menu ? 'sidebar-open' : 'sidebar-closed'}`}>
            <div className="d-flex justify-content-end mt-2">
                <button type="button" className='btn p-0' onClick={(e) => onClick()}  > 
                </button>
            </div>
            <div className="overflow-auto px-3" style={{height: '86vh'}}>
                <div className="box mt-3 py-2 mb-3 rounded" style={{backgroundColor: '#1f2937',}}>
                    <div className="d-flex justify-content-center mb-3">
                        <img src="https://placehold.co/80x80/6c5ce7/ffffff?text=LD" alt="Profile" style={{ border: '4px solid #9333ea'}} className="rounded-circle" />
                    </div>
                    <h5 className='text-center fw-bolder' style={{color: '#fff'}} >{USER_NAME}</h5>
                    <p className='text-center' style={{color: '#cbd5e0',fontSize: '0.875rem'}} >{USER_POSITION}</p>
                </div>
                <div className="nav-link px-2">
                    <NavItem icon={Home} label="Home" slug="home" handleMenu={handleActive} menuActive={menuActive} />
                    <NavItem icon={User} label="About Me" slug="about-me" handleMenu={handleActive} menuActive={menuActive} />
                    <NavItem icon={Lightbulb} label="Skill & Tech" slug="skill" handleMenu={handleActive} menuActive={menuActive} />
                    <NavItem icon={Briefcase} label="Projects" slug="project" handleMenu={handleActive} menuActive={menuActive} />
                    <NavItem icon={Mail} label="Contact" slug="contact" handleMenu={handleActive} menuActive={menuActive} />
                </div>

                <div className="footer-sidebar mb-4">
                    <h5>Contact </h5>
                    <div className="pt-3 border-top border-secondary">
                        <div className="text-uppercase fw-semibold small mb-2">
                            Links
                        </div>

                        <a 
                            href={`mailto:${USER_EMAIL}`} 
                            className="d-flex align-items-center text-decoration-none mb-2"
                        >
                            <i className="bi bi-envelope me-2"></i>
                            <span>Email ({USER_EMAIL})</span>
                        </a>

                        <a 
                            href={USER_GITHUB_URL} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="d-flex align-items-center text-decoration-none mb-2"
                        >
                            <i className="bi bi-github me-2"></i>
                            <span>GitHub Profile</span>
                        </a>

                        {/* LinkedIn */}
                        <a 
                            href={USER_LINKEDIN_URL} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="d-flex align-items-center text-decoration-none mb-2"
                        >
                            <i className="bi bi-linkedin me-2"></i>
                            <span>LinkedIn</span>
                        </a>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Sidebar