
import React, { useState } from 'react';
import { LoanCalculations } from '../types';

interface NotesModalProps {
    loan: LoanCalculations;
    onClose: () => void;
    onSave: (loanId: string, notes: string) => void;
}

const NotesModal: React.FC<NotesModalProps> = ({ loan, onClose, onSave }) => {
    const [notes, setNotes] = useState(loan.notes);

    const handleSave = () => {
        onSave(loan.id, notes);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex justify-center items-center">
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl w-full max-w-md m-4">
                <div className="p-6 border-b dark:border-gray-700">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white">Notes for {loan.memberName}</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Member ID: {loan.memberId}</p>
                </div>
                <div className="p-6">
                    <textarea
                        rows={6}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-brand-primary focus:border-brand-primary block w-full p-2.5 dark:bg-gray-700 dark:border-gray-600 dark:placeholder-gray-400 dark:text-white"
                        placeholder="Add notes here..."
                    />
                </div>
                <div className="flex items-center justify-end p-6 space-x-2 border-t dark:border-gray-700 rounded-b">
                    <button onClick={onClose} type="button" className="text-gray-500 bg-white hover:bg-gray-100 focus:ring-4 focus:outline-none focus:ring-blue-300 rounded-lg border border-gray-200 text-sm font-medium px-5 py-2.5 hover:text-gray-900 focus:z-10 dark:bg-gray-700 dark:text-gray-300 dark:border-gray-500 dark:hover:text-white dark:hover:bg-gray-600">Cancel</button>
                    <button onClick={handleSave} type="button" className="text-white bg-brand-primary hover:bg-brand-secondary focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm px-5 py-2.5 text-center dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800">Save Notes</button>
                </div>
            </div>
        </div>
    );
};

export default NotesModal;
