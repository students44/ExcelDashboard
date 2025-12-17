import React from 'react';
import { clsx } from 'clsx';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

const KPICard = ({ title, value, trend, icon: Icon, trendValue, format = 'number', gradient = 'from-blue-500 to-cyan-500' }) => {
    const isPositive = trendValue >= 0;

    const formattedValue = format === 'currency'
        ? new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)
        : new Intl.NumberFormat('en-US').format(value);

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-border/50 bg-card p-6 shadow-lg transition-all duration-500 hover:shadow-2xl hover:scale-105 hover:-translate-y-1 animate-fadeIn">
            {/* Gradient overlay on hover */}
            <div className={clsx(
                "absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-10 transition-opacity duration-500",
                gradient
            )} />

            {/* Animated background shimmer */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-r from-transparent via-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                style={{
                    backgroundSize: '200% 100%',
                    animation: 'shimmer 3s infinite'
                }}
            />

            <div className="relative z-10">
                <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{title}</p>
                    {Icon && (
                        <div className={clsx(
                            "rounded-xl p-2.5 bg-gradient-to-br shadow-lg transition-transform duration-300 group-hover:scale-110",
                            gradient
                        )}>
                            <Icon className="h-5 w-5 text-white" />
                        </div>
                    )}
                </div>

                <div className="flex items-baseline gap-2 mb-3">
                    <h3 className="text-3xl font-bold bg-gradient-to-br from-foreground to-foreground/70 bg-clip-text text-transparent">
                        {formattedValue}
                    </h3>
                </div>

                {trendValue !== undefined && (
                    <div className="flex items-center">
                        <div className={clsx(
                            "flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition-colors",
                            isPositive
                                ? "bg-green-500/10 text-green-500"
                                : "bg-red-500/10 text-red-500"
                        )}>
                            {isPositive ? (
                                <ArrowUpRight className="h-3.5 w-3.5" />
                            ) : (
                                <ArrowDownRight className="h-3.5 w-3.5" />
                            )}
                            <span>{Math.abs(trendValue)}%</span>
                        </div>
                        <span className="ml-2 text-xs text-muted-foreground">vs last month</span>
                    </div>
                )}
            </div>
        </div>
    );
};

export default KPICard;
