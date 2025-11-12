
import React, { useState, useMemo, useCallback } from 'react';
import { useLoanData } from '../hooks/useLoanData';
import { LoanCalculations, LoanStatus } from '../types';
import SummaryCards from './SummaryCards';
import FilterControls from './FilterControls';
import LoanTable from './LoanTable';
import PaymentStatusChart from './PaymentStatusChart';
import AddPaymentModal from './AddPaymentModal';
import NotesModal from './NotesModal';

const Dashboard: React.FC = () => {
    const { loans, summaryData, addPayment, updateNotes } = useLoanData();
    const [filterStatus, setFilterStatus] = useState<LoanStatus | 'all'>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [modalState, setModalState] = useState<{ type: 'payment' | 'notes' | null, loan: LoanCalculations | null }>({ type: null, loan: null });

    const filteredLoans = useMemo(() => {
        return loans.filter(loan => {
            const statusMatch = filterStatus === 'all' || loan.status === filterStatus;
            const searchMatch = loan.memberName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                                loan.memberId.toLowerCase().includes(searchTerm.toLowerCase());
            return statusMatch && searchMatch;
        });
    }, [loans, filterStatus, searchTerm]);

    const handleAddPaymentClick = useCallback((loan: LoanCalculations) => {
        setModalState({ type: 'payment', loan });
    }, []);

    const handleViewNotesClick = useCallback((loan: LoanCalculations) => {
        setModalState({ type: 'notes', loan });
    }, []);

    const closeModal = useCallback(() => {
        setModalState({ type: null, loan: null });
    }, []);
    
    const handleSavePayment = useCallback((loanId: string, amount: number) => {
        addPayment(loanId, amount);
        closeModal();
    }, [addPayment, closeModal]);

    const handleSaveNotes = useCallback((loanId: string, notes: string) => {
        updateNotes(loanId, notes);
        closeModal();
    }, [updateNotes, closeModal]);

    return (
        <div className="space-y-6">
            <SummaryCards data={summaryData} />
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <FilterControls
                        filterStatus={filterStatus}
                        setFilterStatus={setFilterStatus}
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        loans={filteredLoans}
                    />
                    <LoanTable
                        loans={filteredLoans}
                        onAddPayment={handleAddPaymentClick}
                        onViewNotes={handleViewNotesClick}
                    />
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
                    <h3 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">Loan Status Overview</h3>
                    <PaymentStatusChart data={summaryData.statusCounts} />
                </div>
            </div>

            {modalState.type === 'payment' && modalState.loan && (
                <AddPaymentModal
                    loan={modalState.loan}
                    onClose={closeModal}
                    onSave={handleSavePayment}
                />
            )}

            {modalState.type === 'notes' && modalState.loan && (
                <NotesModal
                    loan={modalState.loan}
                    onClose={closeModal}
                    onSave={handleSaveNotes}
                />
            )}
        </div>
    );
};

export default Dashboard;
