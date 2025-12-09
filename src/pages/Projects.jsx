import React from 'react'
import '../assets/css/global.css';

function Projects() {
    
        const mockProjects = [
            {
                id: 1,
                title: "Real Estate Management Platform",
                description: "A comprehensive web platform for listing, searching, and managing property sales and rentals, built with a strong focus on data integrity and user experience.",
                image: "https://placehold.co/400x200/1abc9c/ffffff?text=Real+Estate+Platform",
                tags: ['PHP', 'Laravel', 'Bootstrap 5', 'JQuery', 'MySQL Database'],
                demoLink: '#',
                repoLink: 'https://github.com/Dalin23Developer/RealEstate.git',
                isReal: true,
            },
            
            {
                id: 2,
                title: "Education Management System Module",
                description: "Development and integration of the Library System module within a large-scale education platform, managing book inventory, checkouts, and student records.",
                image: "https://placehold.co/400x200/2980b9/ffffff?text=Education+System",
                tags: ['Laravel', 'PHP', 'JQuery', 'Blade Templating', 'System Documentation'],
                demoLink: '#',
                repoLink: '#',
                isReal: false,
            },
            {
                id: 3,
                title: "Administrative Control Panel Template",
                description: "A foundational, fully responsive admin dashboard template built on Laravel (Blade) and styled with Bootstrap/JQuery, demonstrating expertise in full-stack architecture, form handling, and reusable UI components for rapid application development.",
                image: "https://placehold.co/400x200/d35400/ffffff?text=Laravel+Dashboard+UI",
                tags: ['Laravel', 'Bootstrap 5', 'JQuery',  'Blade Templating'],
                demoLink: '#',
                repoLink: 'https://github.com/Dalin23Developer/dashboard-laravel-template.git',
                isReal: false,
            },
        ];

    return (
        <section id="projects" className="container my-5">
                <div className="d-flex align-items-center mb-4 border-bottom pb-2">
                    <i className="bi bi-code-slash text-success fs-4 me-2"></i>
                    <h1 className="h3 text-white mb-0">Featured Projects</h1>
                    <span className="ms-2 text-muted">({mockProjects.length} showcases)</span>
                </div>

                <div className="row g-4">
                    {mockProjects.map(project => {
                        const isRealProject = project.isReal;

                        return (
                            <div className="col-12 col-md-6 col-lg-4 col-xl-6" key={project.id}>
                                <div className={`project-card ${isRealProject ? 'real' : 'fake'}`}>
                                    <div className="position-relative">
                                        <img src={project.image} alt={project.title} />
                                        <span className={`project-badge ${isRealProject ? 'live' : 'showcase'}`}>
                                            {isRealProject ? 'Live Code' : 'Experience Showcase'}
                                        </span>
                                    </div>

                                    <div className="p-3 d-flex flex-column flex-grow-1">
                                        <h5 className="text-white mb-2">{project.title}</h5>
                                        <p className=" small mb-3">{project.description}</p>

                                        <div className="project-tags mb-3">
                                            {project.tags.map(tag => (
                                                <span key={tag}>{tag}</span>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="d-flex justify-content-between p-3 border-top border-secondary project-footer">
                                        <a 
                                            href={project.demoLink} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className={project.demoLink === '#' ? 'disabled' : 'text-primary'}
                                        >
                                            Live Demo
                                        </a>
                                        <a 
                                            href={project.repoLink} 
                                            target="_blank" 
                                            rel="noopener noreferrer"
                                            className={isRealProject ? 'text-white' : 'disabled'}
                                        >
                                            GitHub Repo
                                        </a>
                                    </div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </section>

    );
}

export default Projects;