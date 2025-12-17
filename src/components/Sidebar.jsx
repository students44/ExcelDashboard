import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    Building2,
    Users,
    Gamepad2,
    PieChart,
    Settings,
    LogOut,
    Sparkles,
    Menu,
    X
} from 'lucide-react';
import { clsx } from 'clsx';
import ThemeToggle from './ThemeToggle';

const Sidebar = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navItems = [
        { icon: LayoutDashboard, label: 'Overview', path: '/', gradient: 'from-blue-500 to-cyan-500' },
        { icon: PieChart, label: 'Union Summary', path: '/union', gradient: 'from-purple-500 to-pink-500' },
        { icon: Building2, label: 'Club Performance', path: '/club', gradient: 'from-green-500 to-emerald-500' },
        { icon: Users, label: 'Club Details', path: '/club-details', gradient: 'from-orange-500 to-yellow-500' },
        { icon: Gamepad2, label: 'Game Analytics', path: '/game', gradient: 'from-red-500 to-pink-500' },
    ];

    const closeMobileMenu = () => setIsMobileMenuOpen(false);

    return (
        <>
            {/* Mobile Menu Button */}
            <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="fixed top-4 left-4 z-50 lg:hidden rounded-xl bg-card border border-border/50 p-2.5 shadow-lg backdrop-blur-sm transition-all hover:bg-accent"
            >
                {isMobileMenuOpen ? (
                    <X className="h-6 w-6 text-foreground" />
                ) : (
                    <Menu className="h-6 w-6 text-foreground" />
                )}
            </button>

            {/* Overlay for mobile */}
            {isMobileMenuOpen && (
                <div
                    className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
                    onClick={closeMobileMenu}
                />
            )}

            {/* Sidebar */}
            <aside
                className={clsx(
                    "fixed left-0 top-0 z-40 h-screen w-64 border-r border-border/50 bg-gradient-to-b from-card via-card to-secondary backdrop-blur-xl text-card-foreground transition-transform duration-300 shadow-2xl",
                    "lg:translate-x-0",
                    isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex h-16 items-center justify-center border-b border-border/50 px-6 bg-gradient-to-r from-primary/10 to-purple-500/10">
                    <div className="flex items-center gap-2">
                        <Sparkles className="h-6 w-6 text-primary animate-pulse" />
                        <h1 className="text-2xl font-bold bg-gradient-to-r from-primary to-purple-400 bg-clip-text text-transparent">
                            Analytics Pro
                        </h1>
                    </div>
                </div>

                <div className="flex flex-col justify-between h-[calc(100vh-4rem)]">
                    <nav className="space-y-2 px-3 py-6 overflow-y-auto">
                        {navItems.map((item, index) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={closeMobileMenu}
                                className={({ isActive }) =>
                                    clsx(
                                        'group relative flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-all duration-300',
                                        'hover:scale-105 hover:shadow-lg',
                                        isActive
                                            ? `bg-gradient-to-r ${item.gradient} text-white shadow-lg shadow-primary/50`
                                            : 'text-muted-foreground hover:bg-accent/50 hover:text-accent-foreground'
                                    )
                                }
                                style={{ animationDelay: `${index * 0.1}s` }}
                            >
                                {({ isActive }) => (
                                    <>
                                        <item.icon className={clsx(
                                            "h-5 w-5 transition-transform duration-300 flex-shrink-0",
                                            isActive && "scale-110"
                                        )} />
                                        <span className="font-semibold">{item.label}</span>
                                        {isActive && (
                                            <div className="absolute right-3 h-2 w-2 rounded-full bg-white animate-pulse" />
                                        )}
                                    </>
                                )}
                            </NavLink>
                        ))}
                    </nav>

                    <div className="border-t border-border/50 p-4 bg-gradient-to-t from-secondary/50 to-transparent">
                        <ThemeToggle />
                        <button className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-muted-foreground transition-all duration-300 hover:bg-accent/50 hover:text-accent-foreground hover:scale-105">
                            <Settings className="h-5 w-5 flex-shrink-0" />
                            <span>Settings</span>
                        </button>
                        <button className="mt-2 flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium text-destructive transition-all duration-300 hover:bg-destructive/10 hover:scale-105">
                            <LogOut className="h-5 w-5 flex-shrink-0" />
                            <span>Logout</span>
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;
