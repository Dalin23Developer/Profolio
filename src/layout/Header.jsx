import React, { Component, useState } from 'react'
import {  Menu,  Linkedin, Github, FileText } from 'lucide-react';
import '../assets/css/layout.css'


const Header = ({toggleMenu, USER_NAME, onClick}) => {
    
    return (
        <header className="header-custom row py-3 justify-content-between px-3 position-static">
            <div className="col-md-6 d-flex align-items-center">
                <div className=' d-flex align-items-center me-4'>
                    <button type="button" className='btn' onClick={onClick}>
                        <Menu className='color-icon' />
                    </button>
                </div>
                <div className='header-name d-flex align-items-center' >
                    <h3>LA DALIN </h3> <h2 className='mx-2'> | </h2> <h4> DEVELOPER PROFOLIO</h4>
                </div>
            </div>
            <div className="header-icon color-icon col-md-2 d-flex align-items-center justify-content-between ">
                <Github />
                <Linkedin />
                <div className='d-flex align-items-center icon-resume py-1 rounded-pill px-2'>
                    <FileText className='icon me-2'/>
                    <span>Resume</span>
                </div>
            </div>
            
        </header>
    )
}

export default Header