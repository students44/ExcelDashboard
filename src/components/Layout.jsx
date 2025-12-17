import React from 'react';
import Sidebar from './Sidebar';
import { Outlet } from 'react-router-dom';

const Layout = () => {
    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-background to-secondary/30 font-sans antialiased">
            <Sidebar />
            <main className="min-h-screen transition-all duration-300 ease-in-out lg:pl-64">
                <div className="container mx-auto p-4 sm:p-6 lg:p-8 pt-16 lg:pt-8">
                    <Outlet />
                </div>
            </main>

            {/* Decorative background elements - hidden on mobile */}
            <div className="hidden lg:block fixed top-0 right-0 w-96 h-96 bg-primary/10 rounded-full filter blur-3xl opacity-20 animate-pulse pointer-events-none" />
            <div className="hidden lg:block fixed bottom-0 left-64 w-96 h-96 bg-purple-500/10 rounded-full filter blur-3xl opacity-20 animate-pulse pointer-events-none" style={{ animationDelay: '1s' }} />
        </div>
    );
};

export default Layout;
