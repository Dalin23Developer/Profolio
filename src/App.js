import React, { useState } from 'react';
import './App.css';
import Main from './layout/Main';
import { BrowserRouter as Router } from 'react-router-dom';



// Main App Component
const App = () => {
    return (
        <Router>
            <Main />
        </Router>
    );
}

export default App;