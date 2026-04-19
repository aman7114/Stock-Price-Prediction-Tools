import React from 'react';
import { Activity } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="logo-section">
          <div className="icon-wrapper">
            <Activity size={28} className="neon-icon" />
          </div>
          <h1 className="logo-text">
            Quantum<span className="accent">Trade</span> AI
          </h1>
        </div>
        <div className="nav-links">
          <a href="#" className="nav-link active">Dashboard</a>
          <a href="#" className="nav-link">Markets</a>
          <a href="#" className="nav-link">Settings</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
