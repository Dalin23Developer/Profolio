import React from "react";
import "../assets/css/global.css";
import { Lightbulb, Code, Zap, GraduationCap, Database } from "lucide-react";

function Skills() {
    const skillsData = [
        {
            category: "Frontend",
            icon: Code,
            borderColor: "skill-blue",
            skills: ["HTML5 & CSS3", "JavaScript (ES6+)", "jQuery", "Responsive Design", "UI/UX Basics"],
        },
        {
            category: "Backend & Frameworks",
            icon: Zap,
            borderColor: "skill-red",
            skills: ["PHP", "Laravel Framework", "Server-side Logic", "API Development", "MVC Architecture"],
        },
        {
            category: "Databases",
            icon: Database,
            borderColor: "skill-purple",
            skills: ["MySQL", "Database Interaction", "Query Optimization", "Eloquent ORM", "Data Modeling"],
        },
        {
            category: "Tools & Workflow",
            icon: Lightbulb,
            borderColor: "skill-lime",
            skills: ["Git", "GitHub & GitLab", "Postman", "Version Control", "Development Workflow", "Project Collaboration"],
        },
    ];

    return (
        <section className="section skills-box">
            <h2 className="section-title">Core Skills & Technologies</h2>

            <div className="row g-4 mt-4">
                {skillsData.map((skillGroup) => (
                    <div className="col-12 col-md-6 col-lg-4" key={skillGroup.category}>
                        <div className={`skill-card shadow-lg w-100 p-3 rounded-4 border ${skillGroup.borderColor}`}>
                            <div className="d-flex align-items-center mb-3">
                                <skillGroup.icon size={32} className="me-2 skill-icon" />
                                <h5 className="mb-0 text-white">{skillGroup.category}</h5>
                            </div>

                            <div className="d-flex flex-wrap gap-2">
                                {skillGroup.skills.map((skill) => (
                                    <span key={skill} className="badge bg-dark px-3 py-2">
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}

export default Skills;
