
import React from 'react';
import { LoanCalculations, LoanStatus } from '../types';

interface FilterControlsProps {
    filterStatus: LoanStatus | 'all';
    setFilterStatus: (status: LoanStatus | 'all') => void;
    searchTerm: string;
    setSearchTerm: (term: string) => void;
    loans: LoanCalculations[];
}

const FilterControls: React.FC<FilterControlsProps> = ({ filterStatus, setFilterStatus, searchTerm, setSearchTerm, loans }) => {
    
    const exportToCSV = () => {
        const headers = ["Member ID", "Member Name", "Loan Amount", "Interest Rate", "Disbursement Date", "Due Date", "Total Owed", "Total Paid", "Balance", "Status", "Notes"];
        const rows = loans.map(loan => [
            loan.memberId,
            `"${loan.memberName}"`,
            loan.loanAmount,
            loan.interestRate,
            loan.disbursementDate.toLocaleDateString(),
            loan.dueDate.toLocaleDateString(),
            loan.totalOwed,
            loan.totalPaid,
            loan.balance.toFixed(2),
            loan.status,
            `"${loan.notes.replace(/"/g, '""')}"`
        ].join(','));

        const csvContent = "data:text/csv;charset=utf-8," + [headers.join(','), ...rows].join('\n');
        const encodedUri = encodeURI(csvContent);
        const link = document.createElement("a");
        link.setAttribute("href", encodedUri);
        link.setAttribute("download", "quewin_loans_export.csv");
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    };

    return (
        <div className="mb-4 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div className="relative w-full sm:w-auto sm:flex-1">
                 <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                    <svg className="h-5 w-5 text-gray-400" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                    </svg>
                </div>
                <input
                    type="text"
                    placeholder="Search by name or ID..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                />
            </div>
            <div className="flex items-center gap-2">
                <select
                    value={filterStatus}
                    onChange={(e) => setFilterStatus(e.target.value as LoanStatus | 'all')}
                    className="border border-gray-300 dark:border-gray-600 rounded-md bg-white dark:bg-gray-700 py-2 px-3 focus:outline-none focus:ring-2 focus:ring-brand-primary"
                >
                    <option value="all">All Statuses</option>
                    <option value={LoanStatus.Upcoming}>Upcoming</option>
                    <option value={LoanStatus.Overdue}>Overdue</option>
                    <option value={LoanStatus.Paid}>Paid</option>
                </select>
                <button
                    onClick={exportToCSV}
                    className="flex items-center gap-2 px-4 py-2 bg-brand-primary text-white rounded-md hover:bg-brand-secondary focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary dark:focus:ring-offset-gray-800"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M3 17a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zm3.293-7.707a1 1 0 011.414 0L9 10.586V3a1 1 0 112 0v7.586l1.293-1.293a1 1 0 111.414 1.414l-3 3a1 1 0 01-1.414 0l-3-3a1 1 0 010-1.414z" clipRule="evenodd" /></svg>
                    <span>Export</span>
                </button>
            </div>
        </div>
    );
};

export default FilterControls;
