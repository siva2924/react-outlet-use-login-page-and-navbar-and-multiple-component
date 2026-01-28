import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import Navbar from './Navbar';

const ProtectedLayout = ({ isAuthenticated }) => {
    // Check prop instead of localStorage
    // const isAuthenticated = localStorage.getItem('token'); 

    if (!isAuthenticated) {
        // Redirect to login if not authenticated
        return <Navigate to="/" replace />;
    }

    return (
        <div className="app-layout">
            <Navbar />
            <div className="content">
                <Outlet />
            </div>
        </div>
    );
};

export default ProtectedLayout;
