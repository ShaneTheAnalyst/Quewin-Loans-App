import React from 'react';
import { LoanCalculations } from '../types';
import StatusBadge from './StatusBadge';

interface LoanRowProps {
    loan: LoanCalculations;
    onAddPayment: (loan: LoanCalculations) => void;
    onViewNotes: (loan: LoanCalculations) => void;
}

const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-ZA', { style: 'currency', currency: 'ZAR' }).format(amount);
};

const LoanRow: React.FC<LoanRowProps> = ({ loan, onAddPayment, onViewNotes }) => {
    return (
        <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
            <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                <div>{loan.memberName}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">{loan.memberId}</div>
            </td>
            <td className="px-6 py-4">
                <div>Amount: {formatCurrency(loan.loanAmount)}</div>
                <div className="text-xs text-gray-500 dark:text-gray-400">Owed: {formatCurrency(loan.totalOwed)}</div>
            </td>
            <td className="px-6 py-4">{loan.dueDate.toLocaleDateString()}</td>
            <td className="px-6 py-4 font-semibold">{formatCurrency(loan.balance)}</td>
            <td className="px-6 py-4">
                <StatusBadge status={loan.status} />
            </td>
            <td className="px-6 py-4 text-right">
                <div className="flex justify-end items-center space-x-2">
                    <button onClick={() => onAddPayment(loan)} className="font-medium text-brand-primary dark:text-blue-500 hover:underline">Add Payment</button>
                    <button onClick={() => onViewNotes(loan)} className="font-medium text-gray-600 dark:text-gray-400 hover:underline">Notes</button>
                </div>
            </td>
        </tr>
    );
};

export default LoanRow;