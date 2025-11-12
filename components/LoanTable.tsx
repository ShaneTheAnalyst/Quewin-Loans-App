
import React from 'react';
import { LoanCalculations } from '../types';
import LoanRow from './LoanRow';

interface LoanTableProps {
    loans: LoanCalculations[];
    onAddPayment: (loan: LoanCalculations) => void;
    onViewNotes: (loan: LoanCalculations) => void;
}

const LoanTable: React.FC<LoanTableProps> = ({ loans, onAddPayment, onViewNotes }) => {
    return (
        <div className="overflow-x-auto">
            <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
                <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                    <tr>
                        <th scope="col" className="px-6 py-3">Member</th>
                        <th scope="col" className="px-6 py-3">Loan Details</th>
                        <th scope="col" className="px-6 py-3">Due Date</th>
                        <th scope="col" className="px-6 py-3">Balance</th>
                        <th scope="col" className="px-6 py-3">Status</th>
                        <th scope="col" className="px-6 py-3 text-right">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {loans.length > 0 ? (
                        loans.map(loan => (
                            <LoanRow
                                key={loan.id}
                                loan={loan}
                                onAddPayment={onAddPayment}
                                onViewNotes={onViewNotes}
                            />
                        ))
                    ) : (
                        <tr>
                            <td colSpan={6} className="text-center py-8 text-gray-500 dark:text-gray-400">
                                No loans match the current filters.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default LoanTable;
