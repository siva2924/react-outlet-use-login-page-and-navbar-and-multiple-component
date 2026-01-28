import React from 'react';
import { NavLink } from 'react-router-dom';

const Navbar = () => {
    // Logout logic removed as requested

    return (
        <nav className="navbar">
            <div className="nav-links">
                <NavLink
                    to="/home"
                    className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                    Home
                </NavLink>
                <NavLink
                    to="/profile"
                    className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
                >
                    Profile
                </NavLink>
            </div>
            {/* Logout button removed */}
        </nav>
    );
};

export default Navbar;
