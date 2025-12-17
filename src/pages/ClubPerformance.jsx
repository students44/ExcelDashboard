import React, { useMemo, useState } from 'react';
import { Search, Building2 } from 'lucide-react';
import Table from '../components/Table';
import { generateClubData } from '../data/mockData';

const ClubPerformance = () => {
    const [searchTerm, setSearchTerm] = useState('');
    const clubData = useMemo(() => generateClubData(50), []);

    const filteredData = clubData.filter(club =>
        club.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        club.region.toLowerCase().includes(searchTerm.toLowerCase())
    );

    const headers = ['Club Name', 'Region', 'Country', 'Total Settlement', 'Transactions', 'Status'];

    const renderRow = (club) => (
        <>
            <td className="p-3 sm:p-4">
                <div className="flex items-center gap-2 sm:gap-3">
                    <div className="hidden sm:block rounded-lg bg-gradient-to-br from-blue-500 to-cyan-500 p-2">
                        <Building2 className="h-4 w-4 text-white" />
                    </div>
                    <span className="font-semibold text-sm sm:text-base truncate">{club.name}</span>
                </div>
            </td>
            <td className="p-3 sm:p-4 text-muted-foreground text-xs sm:text-sm hidden md:table-cell">{club.region}</td>
            <td className="p-3 sm:p-4 text-muted-foreground text-xs sm:text-sm hidden lg:table-cell">{club.country}</td>
            <td className="p-3 sm:p-4 font-semibold text-foreground text-xs sm:text-sm">
                {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', notation: 'compact' }).format(club.totalSettlement)}
            </td>
            <td className="p-3 sm:p-4 text-muted-foreground text-xs sm:text-sm hidden sm:table-cell">{club.transactions.toLocaleString()}</td>
            <td className="p-3 sm:p-4">
                <span className={`inline-flex items-center rounded-full px-2 sm:px-3 py-1 text-xs font-semibold shadow-sm ${club.status === 'Active'
                        ? 'bg-gradient-to-r from-green-500/10 to-emerald-500/10 text-green-600 border border-green-500/20'
                        : 'bg-gradient-to-r from-red-500/10 to-pink-500/10 text-red-600 border border-red-500/20'
                    }`}>
                    <span className={`mr-1 sm:mr-1.5 h-1.5 w-1.5 rounded-full ${club.status === 'Active' ? 'bg-green-500' : 'bg-red-500'}`} />
                    <span className="hidden sm:inline">{club.status}</span>
                    <span className="sm:hidden">{club.status[0]}</span>
                </span>
            </td>
        </>
    );

    const responsiveHeaders = ['Club', 'Region', 'Country', 'Settlement', 'Trans.', 'Status'];

    return (
        <div className="space-y-6 sm:space-y-8 animate-fadeIn">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div>
                    <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-foreground via-green-500 to-emerald-400 bg-clip-text text-transparent mb-2">
                        Club Performance
                    </h1>
                    <p className="text-sm sm:text-base text-muted-foreground">Detailed club metrics and rankings</p>
                </div>

                <div className="relative w-full sm:w-80">
                    <Search className="absolute left-3 sm:left-4 top-1/2 -translate-y-1/2 h-4 w-4 sm:h-5 sm:w-5 text-muted-foreground" />
                    <input
                        placeholder="Search clubs or regions..."
                        className="flex h-10 sm:h-12 w-full rounded-xl border border-border/50 bg-card/50 backdrop-blur-sm px-10 sm:px-12 py-2 text-sm shadow-lg transition-all placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    {searchTerm && (
                        <div className="absolute right-3 sm:right-4 top-1/2 -translate-y-1/2">
                            <span className="rounded-full bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">
                                {filteredData.length}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            <div className="overflow-x-auto -mx-4 sm:mx-0">
                <div className="inline-block min-w-full align-middle px-4 sm:px-0">
                    <Table
                        headers={responsiveHeaders}
                        data={filteredData}
                        renderRow={renderRow}
                    />
                </div>
            </div>
        </div>
    );
};

export default ClubPerformance;
