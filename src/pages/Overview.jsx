import React, { useMemo } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    LineChart,
    Line,
    Area,
    AreaChart
} from 'recharts';
import {
    DollarSign,
    Users,
    Trophy,
    Activity,
    Download,
    TrendingUp
} from 'lucide-react';
import KPICard from '../components/KPICard';
import ChartContainer from '../components/ChartContainer';
import { generateUnionData, generateTrendData, generateClubData } from '../data/mockData';

const Overview = () => {
    const unionData = useMemo(() => generateUnionData(), []);
    const trendData = useMemo(() => generateTrendData(), []);
    const clubData = useMemo(() => generateClubData(10), []);

    const regionData = useMemo(() => {
        const regions = {};
        clubData.forEach(club => {
            if (!regions[club.region]) {
                regions[club.region] = { name: club.region, value: 0 };
            }
            regions[club.region].value += club.totalSettlement;
        });
        return Object.values(regions).sort((a, b) => b.value - a.value);
    }, [clubData]);

    return (
        <div className="space-y-6 sm:space-y-8">
            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-slideIn">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground via-primary to-purple-400 bg-clip-text text-transparent mb-2">
                        Dashboard Overview
                    </h1>
                    <p className="text-sm sm:text-base text-muted-foreground flex items-center gap-2">
                        <TrendingUp className="h-4 w-4" />
                        Real-time performance analytics
                    </p>
                </div>
                <div className="flex items-center gap-2 sm:gap-3">
                    <select className="flex-1 sm:flex-none rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-medium shadow-lg transition-all hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary">
                        <option>Last 30 Days</option>
                        <option>This Quarter</option>
                        <option>This Year</option>
                    </select>
                    <button className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-primary to-purple-500 px-3 sm:px-4 py-2 sm:py-2.5 text-xs sm:text-sm font-semibold text-white shadow-lg shadow-primary/50 transition-all hover:shadow-xl hover:scale-105 whitespace-nowrap">
                        <Download className="h-3 w-3 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline">Export Report</span>
                        <span className="sm:hidden">Export</span>
                    </button>
                </div>
            </div>

            {/* KPI Cards */}
            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4" style={{ animationDelay: '0.1s' }}>
                <KPICard
                    title="Total Settlements"
                    value={unionData.totalSettlements}
                    format="currency"
                    icon={DollarSign}
                    trendValue={unionData.growth.settlements}
                    gradient="from-blue-500 to-cyan-500"
                />
                <KPICard
                    title="Total Revenue"
                    value={unionData.totalRevenue}
                    format="currency"
                    icon={Activity}
                    trendValue={unionData.growth.revenue}
                    gradient="from-green-500 to-emerald-500"
                />
                <KPICard
                    title="Active Players"
                    value={unionData.activePlayers}
                    icon={Users}
                    trendValue={5.2}
                    gradient="from-purple-500 to-pink-500"
                />
                <KPICard
                    title="Total Wins"
                    value={unionData.totalWins}
                    icon={Trophy}
                    trendValue={-2.1}
                    gradient="from-orange-500 to-red-500"
                />
            </div>

            {/* Charts */}
            <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-7" style={{ animationDelay: '0.2s' }}>
                <ChartContainer title="Revenue & Settlement Trends" className="lg:col-span-4" gradient="from-blue-500 to-cyan-500">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData}>
                            <defs>
                                <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(217 91% 60%)" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="hsl(217 91% 60%)" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorSettlements" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="hsl(280 100% 70%)" stopOpacity={0.6} />
                                    <stop offset="95%" stopColor="hsl(280 100% 70%)" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} />
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} />
                            <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--card))',
                                    borderColor: 'hsl(var(--border))',
                                    borderRadius: '12px',
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                                    fontSize: '12px'
                                }}
                                itemStyle={{ color: 'hsl(var(--card-foreground))' }}
                            />
                            <Area type="monotone" dataKey="revenue" stroke="hsl(217 91% 60%)" strokeWidth={2} fill="url(#colorRevenue)" />
                            <Area type="monotone" dataKey="settlements" stroke="hsl(280 100% 70%)" strokeWidth={2} fill="url(#colorSettlements)" />
                        </AreaChart>
                    </ResponsiveContainer>
                </ChartContainer>

                <ChartContainer title="Top Regions by Settlement" className="lg:col-span-3" gradient="from-purple-500 to-pink-500">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={regionData.slice(0, 6)} layout="vertical">
                            <defs>
                                <linearGradient id="barGradient" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stopColor="hsl(217 91% 60%)" />
                                    <stop offset="100%" stopColor="hsl(280 100% 70%)" />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} horizontal={false} />
                            <XAxis type="number" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} hide />
                            <YAxis dataKey="name" type="category" width={80} stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} />
                            <Tooltip
                                cursor={{ fill: 'hsl(var(--accent))' }}
                                contentStyle={{
                                    backgroundColor: 'hsl(var(--card))',
                                    borderColor: 'hsl(var(--border))',
                                    borderRadius: '12px',
                                    boxShadow: '0 10px 40px rgba(0,0,0,0.2)',
                                    fontSize: '12px'
                                }}
                                itemStyle={{ color: 'hsl(var(--card-foreground))' }}
                            />
                            <Bar dataKey="value" fill="url(#barGradient)" radius={[0, 8, 8, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </div>
        </div>
    );
};

export default Overview;
