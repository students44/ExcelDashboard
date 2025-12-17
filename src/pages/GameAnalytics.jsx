import React, { useMemo } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    PieChart,
    Pie,
    Cell,
    Legend
} from 'recharts';
import { Gamepad2, Target } from 'lucide-react';
import ChartContainer from '../components/ChartContainer';
import Table from '../components/Table';
import { generateGameData } from '../data/mockData';

const GameAnalytics = () => {
    const gameData = useMemo(() => generateGameData(), []);
    const sortedData = [...gameData].sort((a, b) => b.totalBets - a.totalBets);

    const COLORS = [
        'hsl(217 91% 60%)',
        'hsl(280 100% 70%)',
        'hsl(160 84% 39%)',
        'hsl(25 95% 53%)',
        'hsl(0 84% 60%)',
        'hsl(43 96% 56%)',
        'hsl(340 82% 52%)',
        'hsl(262 83% 58%)'
    ];

    const headers = ['Game', 'Bets', 'Wins', 'Players', 'Conv.'];

    const renderRow = (game) => (
        <>
            <td className="p-3 sm:p-4">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="hidden sm:block rounded-lg bg-gradient-to-br from-red-500 to-pink-500 p-2">
                        <Gamepad2 className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base">{game.name}</span>
                </div>
            </td>
            <td className="p-3 sm:p-4 font-semibold text-foreground text-xs sm:text-sm">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(game.totalBets)}
            </td>
            <td className="p-3 sm:p-4 font-semibold text-green-500 text-xs sm:text-sm hidden sm:table-cell">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(game.totalWins)}
            </td>
            <td className="p-3 sm:p-4 text-muted-foreground text-xs sm:text-sm hidden md:table-cell">{game.activePlayers.toLocaleString()}</td>
            <td className="p-3 sm:p-4">
                <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden max-w-[80px] sm:max-w-none">
                        <div
                            className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full transition-all duration-500"
                            style={{ width: `${Math.min(game.conversionRate * 10, 100)}%` }}
                        />
                    </div>
                    <span className="text-xs sm:text-sm font-semibold text-foreground whitespace-nowrap">
                        {game.conversionRate.toFixed(1)}%
                    </span>
                </div>
            </td>
        </>
    );

    return (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div>
                <div className="flex items-center gap-2 sm:gap-3 mb-2">
                    <div className="rounded-xl bg-gradient-to-br from-red-500 to-pink-500 p-2 sm:p-3 shadow-lg">
                        <Gamepad2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground via-red-500 to-pink-400 bg-clip-text text-transparent">
                        Game Analytics
                    </h1>
                </div>
                <p className="text-sm sm:text-base text-muted-foreground flex items-center gap-2">
                    <Target className="h-4 w-4" />
                    Game-level statistics and player engagement
                </p>
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
                <ChartContainer title="Betting Volume by Game" gradient="from-red-500 to-pink-500">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={sortedData} layout="vertical">
                            <defs>
                                <linearGradient id="gameBarGradient" x1="0" y1="0" x2="1" y2="0">
                                    <stop offset="0%" stopColor="hsl(0 84% 60%)" />
                                    <stop offset="100%" stopColor="hsl(340 82% 52%)" />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} horizontal={false} />
                            <XAxis type="number" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} hide />
                            <YAxis dataKey="name" type="category" width={60} stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} />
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
                            <Bar dataKey="totalBets" fill="url(#gameBarGradient)" radius={[0, 8, 8, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>

                <ChartContainer title="Win Distribution" gradient="from-purple-500 to-pink-500">
                    <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                            <Pie
                                data={sortedData.slice(0, 8)}
                                cx="50%"
                                cy="50%"
                                labelLine={false}
                                label={false}
                                innerRadius={50}
                                outerRadius={90}
                                fill="#8884d8"
                                paddingAngle={2}
                                dataKey="totalWins"
                            >
                                {sortedData.slice(0, 8).map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                ))}
                            </Pie>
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
                            <Legend
                                wrapperStyle={{ fontSize: '10px' }}
                                iconSize={8}
                            />
                        </PieChart>
                    </ResponsiveContainer>
                </ChartContainer>
            </div>

            <div className="rounded-2xl border border-border/50 bg-card p-4 sm:p-6 shadow-lg">
                <div className="flex items-center gap-2 sm:gap-3 mb-4 sm:mb-6">
                    <div className="h-2 w-2 rounded-full bg-gradient-to-r from-red-500 to-pink-500 animate-pulse" />
                    <h3 className="text-base sm:text-lg font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                        Detailed Performance
                    </h3>
                </div>
                <div className="overflow-x-auto -mx-4 sm:mx-0">
                    <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                        <Table
                            headers={headers}
                            data={gameData}
                            renderRow={renderRow}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GameAnalytics;
