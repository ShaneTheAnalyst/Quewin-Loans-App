
import React from 'react';
import { LoanStatus } from '../types';

interface StatusBadgeProps {
    status: LoanStatus;
}

const StatusBadge: React.FC<StatusBadgeProps> = ({ status }) => {
    const statusStyles: { [key in LoanStatus]: string } = {
        [LoanStatus.Paid]: 'bg-status-green/10 text-status-green dark:bg-status-green/20',
        [LoanStatus.Overdue]: 'bg-status-red/10 text-status-red dark:bg-status-red/20',
        [LoanStatus.Upcoming]: 'bg-status-yellow/10 text-status-yellow dark:bg-status-yellow/20',
    };

    return (
        <span className={`px-2 py-1 text-xs font-medium rounded-full ${statusStyles[status]}`}>
            {status}
        </span>
    );
};

export default StatusBadge;
