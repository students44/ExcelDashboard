import React from 'react';

const ChartContainer = ({ title, children, className, gradient = 'from-blue-500 to-cyan-500' }) => {
    return (
        <div className={`group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-500 hover:shadow-2xl animate-fadeIn ${className}`}>
            {/* Gradient accent bar */}
            <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${gradient}`} />

            {/* Animated background */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

            <div className="relative z-10">
                <div className="flex items-center gap-3 mb-6">
                    <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${gradient} animate-pulse`} />
                    <h3 className="text-lg font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        {title}
                    </h3>
                </div>

                <div className="h-[300px] w-full">
                    {children}
                </div>
            </div>
        </div>
    );
};

export default ChartContainer;
