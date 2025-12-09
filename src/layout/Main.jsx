import React, { useState } from "react";
import Header from "./Header";
import Sidebar from "./Sidebar";
import Home from "../pages/Home";
import About from "../pages/About";
import Skills from "../pages/Skill";
import Projects from "../pages/Projects";
import Contact from "../pages/Contact";
import { Routes, Route, useNavigate } from "react-router-dom";

const USER_INFORM = {
    USER_NAME: "LA DALIN",
    USER_POSITION: "Web Developer",
    USER_ROLE: "Software Engineering Student",
    USER_UNIVERSITY: "Beltie International University",
    USER_EMAIL: "lin280454@gmail.com",
    USER_PHONE: "071 508 7086",
};
const mockProjects = [
    {
        id: 1,
        title: "E-Commerce Checkout Flow",
        description: "A secure and highly-optimized React front-end for a multi-step checkout process with integrated payment gateways.",
        image: "https://placehold.co/400x200/2f3542/ffffff?text=React+E-Commerce+Project",
        tags: ['React', 'Redux', 'Stripe API', 'Bootstrap'],
        demoLink: '#',
        repoLink: '#',
    },
    {
        id: 2,
        title: "Real-time Chat Application",
        description: "Built a fully functional chat application featuring private and group messaging, powered by WebSocket technology.",
        image: "https://placehold.co/400x200/a4b0be/ffffff?text=WebSockets+Chat+App",
        tags: ['Node.js', 'Express', 'Socket.io', 'MongoDB'],
        demoLink: '#',
        repoLink: '#',
    },
    {
        id: 3,
        title: "AI-Powered Content Generator",
        description: "A Next.js application leveraging the Gemini API to generate structured content from natural language prompts.",
        image: "https://placehold.co/400x200/c23616/ffffff?text=Gemini+AI+Integration",
        tags: ['Next.js', 'TypeScript', 'Gemini API', 'Vercel'],
        demoLink: '#',
        repoLink: '#',
    },
    {
        id: 4,
        title: "Investment Tracker Dashboard",
        description: "A data visualization tool for tracking personal investment portfolios with real-time stock data fetching.",
        image: "https://placehold.co/400x200/575fcf/ffffff?text=D3.js+Dashboard",
        tags: ['D3.js', 'React', 'Financial API', 'Chakra UI'],
        demoLink: '#',
        repoLink: '#',
    },
];

const Main = () => {
    
    const [menu, setMenu] = useState(true);
    const onClick = () => {
        setMenu(!menu)
    }
    return (
        <div className="container-fluid p-0 ">
            <Header onClick={onClick} />
            <div className="row col-12">
                <nav className="col-md-3">
                    <Sidebar menu={menu} onClick={onClick} USER_INFORM={USER_INFORM} />
                </nav>
                <main className={`main-area col-md-9 ${menu ? 'main-shift' : ''}`}>
                    <Routes>
                        <Route index element={<Home USER_INFORM={USER_INFORM} />} />
                        <Route path="/home" element={<Home USER_INFORM={USER_INFORM} />} />
                        <Route path="/about-me" element={<About USER_INFORM={USER_INFORM} />} />
                        <Route path="/skill" element={<Skills />} />
                        <Route path="/project" element={<Projects />} />
                        <Route path="/contact" element={<Contact />} />
                    </Routes>
                </main>
            </div>
        </div>
    );
}

export default Main