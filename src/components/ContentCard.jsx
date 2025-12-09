import React from 'react';
import {  Github,  Link } from 'lucide-react';

// Helper Component for Project Card
const ContentCard = ({ project }) => {
    return (
        <div className="card h-100 border-0 shadow-lg project-card-custom">
            
            {/* Image Section */}
            <div className="project-image-container">
                <img 
                    src={project.image} 
                    alt={project.title} 
                    className="card-img-top project-image" 
                />
            </div>

            <div className="card-body d-flex flex-column">
                <h2 className="card-title h5 mb-2 text-white">
                    {project.title}
                </h2>
                
                <p className="card-text small text-secondary flex-grow-1 mb-3">
                    {project.description}
                </p>
                
                {/* Technology Tags */}
                <div className="d-flex flex-wrap gap-2 mb-3">
                    {project.tags.map(tag => (
                        <span key={tag} className="badge tag-badge-custom">
                            {tag}
                        </span>
                    ))}
                </div>
            </div>

            {/* Project Links Footer */}
            <div className="card-footer d-flex align-items-center justify-content-between text-secondary bg-transparent border-top-custom">
                <a 
                    href={project.demoLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="d-flex align-items-center space-x-1 small fw-semibold text-info text-decoration-none"
                >
                    <Link className="link-icon" />
                    <span>Live Demo</span>
                </a>
                <a 
                    href={project.repoLink} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="d-flex align-items-center space-x-1 small fw-semibold text-secondary text-decoration-none hover-white"
                >
                    <Github className="link-icon" />
                    <span>GitHub Repo</span>
                </a>
            </div>
        </div>
    );
};

export default ContentCard;