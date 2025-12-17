import React, { useMemo } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { TrendingUp, TrendingDown, DollarSign, Activity, Zap, Target } from 'lucide-react';
import KPICard from '../components/KPICard';
import ChartContainer from '../components/ChartContainer';
import { generateUnionData, generateTrendData } from '../data/mockData';

const UnionSummary = () => {
    const unionData = useMemo(() => generateUnionData(), []);
    const trendData = useMemo(() => generateTrendData(12), []);

    return (
        <div className="space-y-6 sm:space-y-8">
            <div className="animate-slideIn">
                <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground via-purple-500 to-pink-400 bg-clip-text text-transparent mb-2">
                    Union Performance Summary
                </h1>
                <p className="text-sm sm:text-base text-muted-foreground flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Aggregated union-level KPIs and financial trends
                </p>
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
                <KPICard
                    title="YTD Revenue"
                    value={unionData.totalRevenue * 12}
                    format="currency"
                    icon={DollarSign}
                    trendValue={12.5}
                    gradient="from-green-500 to-emerald-500"
                />
                <KPICard
                    title="Monthly Settlements"
                    value={unionData.totalSettlements}
                    format="currency"
                    icon={Activity}
                    trendValue={8.2}
                    gradient="from-blue-500 to-cyan-500"
                />
                <KPICard
                    title="Weekly Growth"
                    value={unionData.growth.revenue}
                    icon={TrendingUp}
                    format="number"
                    trendValue={2.1}
                    gradient="from-purple-500 to-pink-500"
                />
                <KPICard
                    title="Avg Transaction"
                    value={unionData.totalRevenue / unionData.totalBets}
                    format="currency"
                    icon={Zap}
                    trendValue={-0.5}
                    gradient="from-orange-500 to-yellow-500"
                />
            </div>

            <ChartContainer title="Financial Growth Trend (12 Months)" gradient="from-green-500 to-emerald-500">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={trendData}>
                        <defs>
                            <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="5%" stopColor="hsl(160 84% 39%)" stopOpacity={0.8} />
                                <stop offset="95%" stopColor="hsl(160 84% 39%)" stopOpacity={0} />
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
                        <Area type="monotone" dataKey="revenue" stroke="hsl(160 84% 39%)" strokeWidth={2} fill="url(#colorGrowth)" />
                    </AreaChart>
                </ResponsiveContainer>
            </ChartContainer>
        </div>
    );
};

export default UnionSummary;
