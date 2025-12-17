import React, { useMemo } from 'react';
import {
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer
} from 'recharts';
import { User, Wallet, Calendar, MapPin, Building2 } from 'lucide-react';
import KPICard from '../components/KPICard';
import ChartContainer from '../components/ChartContainer';
import Table from '../components/Table';
import { generateClubData, generateTrendData } from '../data/mockData';

const ClubDetails = () => {
    const club = useMemo(() => generateClubData(1)[0], []);
    const dailyActivity = useMemo(() => generateTrendData(7), []);

    const headers = ['Date', 'ID', 'Type', 'Amount', 'Status'];
    const logs = [
        { date: '2023-10-25', id: 'TXN-001', type: 'Settlement', amount: 5000, status: 'Completed' },
        { date: '2023-10-24', id: 'TXN-002', type: 'Commission', amount: 200, status: 'Completed' },
        { date: '2023-10-23', id: 'TXN-003', type: 'Settlement', amount: 3500, status: 'Pending' },
        { date: '2023-10-22', id: 'TXN-004', type: 'Adjustment', amount: -50, status: 'Completed' },
        { date: '2023-10-21', id: 'TXN-005', type: 'Settlement', amount: 4200, status: 'Completed' },
    ];

    const renderRow = (log) => (
        <>
            <td className="p-3 sm:p-4 text-muted-foreground font-mono text-xs">{log.date}</td>
            <td className="p-3 sm:p-4 font-mono text-xs font-semibold hidden sm:table-cell">{log.id}</td>
            <td className="p-3 sm:p-4">
                <span className="inline-flex items-center rounded-full px-2 sm:px-2.5 py-0.5 sm:py-1 text-xs font-medium bg-primary/10 text-primary border border-primary/20">
                    {log.type}
                </span>
            </td>
            <td className={`p-3 sm:p-4 font-semibold text-xs sm:text-sm ${log.amount < 0 ? 'text-red-500' : 'text-foreground'}`}>
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(log.amount)}
            </td>
            <td className="p-3 sm:p-4">
                <span className={`inline-flex items-center rounded-full px-2 sm:px-3 py-0.5 sm:py-1 text-xs font-semibold shadow-sm ${log.status === 'Completed'
                        ? 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-600 border border-green-500/20'
                        : 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 text-yellow-600 border border-yellow-500/20'
                    }`}>
                    <span className={`mr-1 h-1.5 w-1.5 rounded-full ${log.status === 'Completed' ? 'bg-green-500' : 'bg-yellow-500'}`} />
                    <span className="hidden sm:inline">{log.status}</span>
                    <span className="sm:hidden">{log.status[0]}</span>
                </span>
            </td>
        </>
    );

    return (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 sm:gap-3 mb-2">
                        <div className="rounded-xl bg-gradient-to-br from-orange-500 to-yellow-500 p-2 sm:p-3 shadow-lg">
                            <Building2 className="h-5 w-5 sm:h-6 sm:w-6 text-white" />
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground via-orange-500 to-yellow-400 bg-clip-text text-transparent">
                            {club.name}
                        </h1>
                    </div>
                    <p className="text-sm sm:text-base text-muted-foreground flex items-center gap-2">
                        <MapPin className="h-4 w-4" />
                        {club.region}, {club.country}
                    </p>
                </div>
                <div className="flex items-center gap-2">
                    <span className={`inline-flex items-center rounded-xl px-3 sm:px-4 py-1.5 sm:py-2 text-xs sm:text-sm font-bold shadow-lg ${club.status === 'Active'
                            ? 'bg-gradient-to-r from-green-500 to-emerald-500 text-white'
                            : 'bg-gradient-to-r from-red-500 to-pink-500 text-white'
                        }`}>
                        <span className="mr-2 h-2 w-2 rounded-full bg-white animate-pulse" />
                        {club.status}
                    </span>
                </div>
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-3">
                <KPICard
                    title="Club Manager"
                    value={club.manager}
                    format="string"
                    icon={User}
                    gradient="from-purple-500 to-pink-500"
                />
                <KPICard
                    title="Current Balance"
                    value={club.closingBalance}
                    format="currency"
                    icon={Wallet}
                    trendValue={5.3}
                    gradient="from-green-500 to-emerald-500"
                />
                <KPICard
                    title="Total Transactions"
                    value={club.transactions}
                    format="number"
                    icon={Calendar}
                    trendValue={12.8}
                    gradient="from-blue-500 to-cyan-500"
                />
            </div>

            <div className="grid gap-4 sm:gap-6 grid-cols-1 lg:grid-cols-2">
                <ChartContainer title="Daily Settlement Activity" gradient="from-orange-500 to-yellow-500">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={dailyActivity}>
                            <defs>
                                <linearGradient id="barGradientDaily" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor="hsl(25 95% 53%)" />
                                    <stop offset="100%" stopColor="hsl(43 96% 56%)" />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" opacity={0.3} vertical={false} />
                            <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} />
                            <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: '10px' }} />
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
                            <Bar dataKey="settlements" fill="url(#barGradientDaily)" radius={[8, 8, 0, 0]} />
                        </BarChart>
                    </ResponsiveContainer>
                </ChartContainer>

                <div className="rounded-2xl border border-border/50 bg-card p-4 sm:p-6 shadow-lg">
                    <div className="flex items-center gap-2 sm:gap-3 mb-4">
                        <div className="h-2 w-2 rounded-full bg-gradient-to-r from-blue-500 to-cyan-500 animate-pulse" />
                        <h3 className="text-base sm:text-lg font-bold bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                            Recent Logs
                        </h3>
                    </div>
                    <div className="max-h-[300px] overflow-auto -mx-4 sm:mx-0">
                        <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                            <Table
                                headers={headers}
                                data={logs}
                                renderRow={renderRow}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ClubDetails;
