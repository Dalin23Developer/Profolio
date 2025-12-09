import React from 'react'
import '../assets/css/global.css';

function Home({ USER_INFORM = {} }) {
    const {USER_NAME, USER_ROLE, USER_UNIVERSITY, USER_EMAIL} = USER_INFORM;

    return (
        <section className="section home-box d-flex align-items-center">
            <div className="home-container row ">
                <div className="profile-image col-md-4">
                    <img src="https://placehold.co/400x400/34495e/ffffff?text=LA+DALIN" alt="Profile" />
                </div>
                <div className="profile-info col-md-8">
                    <h1 className="hello-text">Hello, I'm {USER_NAME}</h1>
                    <h1 className="user-title">{USER_ROLE}</h1>
                    <p className="university-text">Currently learning at {USER_UNIVERSITY}</p>
                    <a href={`mailto:${USER_EMAIL}`} className="email-button">{USER_EMAIL}</a>
                </div>
            </div>
        </section>
    );
}
export default Home