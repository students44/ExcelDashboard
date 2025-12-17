import React from 'react';
import { clsx } from 'clsx';

const Table = ({ headers, data, renderRow, className }) => {
    return (
        <div className={clsx("w-full overflow-auto rounded-2xl border border-border/50 bg-card/50 backdrop-blur-sm shadow-lg", className)}>
            <table className="w-full caption-bottom text-sm">
                <thead className="[&_tr]:border-b sticky top-0 bg-gradient-to-r from-card to-secondary/50 backdrop-blur-xl z-10">
                    <tr className="border-b border-border/50">
                        {headers.map((header, index) => (
                            <th
                                key={index}
                                className="h-14 px-6 text-left align-middle font-bold text-foreground tracking-wide [&:has([role=checkbox])]:pr-0"
                            >
                                {header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0">
                    {data.map((item, index) => (
                        <tr
                            key={index}
                            className="group border-b border-border/30 transition-all duration-300 hover:bg-accent/50 hover:shadow-md"
                            style={{ animationDelay: `${index * 0.02}s` }}
                        >
                            {renderRow(item)}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
