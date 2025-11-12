import { useState, useMemo, useCallback } from 'react';
import { Loan, LoanCalculations, LoanStatus, Payment, SummaryData } from '../types';

const INTEREST_RATE = 0.30;
const LOAN_TERM_DAYS = 30;
const MEMBER_COUNT = 300;

// --- Mock Data Generation ---
const firstNames = ["Adebayo", "Chiamaka", "Emeka", "Fatima", "Idris", "Kwame", "Ngozi", "Olamide", "Sadia", "Yemi"];
const lastNames = ["Adewale", "Bello", "Chukwu", "Danjuma", "Eze", "Gbadamosi", "Ibrahim", "Jide", "Kolawole", "Lawan"];

const generateMockLoans = (): Loan[] => {
    const loans: Loan[] = [];
    const today = new Date();

    for (let i = 0; i < MEMBER_COUNT; i++) {
        const memberId = `QL-${1001 + i}`;
        const memberName = `${firstNames[Math.floor(Math.random() * firstNames.length)]} ${lastNames[Math.floor(Math.random() * lastNames.length)]}`;
        
        const disbursementDate = new Date(today.getTime() - Math.floor(Math.random() * 60) * 24 * 60 * 60 * 1000);
        const dueDate = new Date(disbursementDate.getTime() + LOAN_TERM_DAYS * 24 * 60 * 60 * 1000);
        const loanAmount = Math.floor(Math.random() * (10000 - 5000 + 1) + 5000); // Loan amounts between 5,000 and 10,000
        const totalOwed = loanAmount * (1 + INTEREST_RATE);

        const payments: Payment[] = [];
        const paymentScenario = Math.random();

        if (paymentScenario < 0.4) { // Paid in full
            const paymentDate = new Date(disbursementDate.getTime() + Math.floor(Math.random() * (LOAN_TERM_DAYS + 10)) * 24 * 60 * 60 * 1000);
            payments.push({ id: `P-${memberId}-1`, amount: totalOwed, date: paymentDate });
        } else if (paymentScenario < 0.7) { // Partial payment
             const numPayments = Math.floor(Math.random() * 3) + 1;
             let amountPaid = 0;
             for (let j = 0; j < numPayments; j++) {
                const paymentAmount = Math.floor(Math.random() * (totalOwed / numPayments));
                amountPaid += paymentAmount;
                if(amountPaid > totalOwed) break;
                const paymentDate = new Date(disbursementDate.getTime() + Math.floor(Math.random() * LOAN_TERM_DAYS) * 24 * 60 * 60 * 1000);
                payments.push({ id: `P-${memberId}-${j+1}`, amount: paymentAmount, date: paymentDate });
             }
        } // The rest have no payments yet

        loans.push({
            id: `L-${memberId}`,
            memberId,
            memberName,
            loanAmount,
            interestRate: INTEREST_RATE,
            disbursementDate,
            dueDate,
            payments,
            notes: i % 10 === 0 ? 'High priority client. Follow up closely.' : '',
        });
    }
    return loans;
};

// --- Calculation Logic ---
const calculateLoanDetails = (loan: Loan): LoanCalculations => {
    const totalOwed = loan.loanAmount * (1 + loan.interestRate);
    const totalPaid = loan.payments.reduce((acc, p) => acc + p.amount, 0);
    const balance = totalOwed - totalPaid;

    let status: LoanStatus;
    if (balance <= 0) {
        status = LoanStatus.Paid;
    } else if (new Date() > loan.dueDate) {
        status = LoanStatus.Overdue;
    } else {
        status = LoanStatus.Upcoming;
    }

    return { ...loan, totalOwed, totalPaid, balance, status };
};

// --- The Custom Hook ---
export const useLoanData = () => {
    const [loans, setLoans] = useState<Loan[]>(() => generateMockLoans());

    const processedLoans: LoanCalculations[] = useMemo(() => {
        return loans.map(calculateLoanDetails).sort((a,b) => a.dueDate.getTime() - b.dueDate.getTime());
    }, [loans]);

    const summaryData: SummaryData = useMemo(() => {
        const initialSummary: SummaryData = {
            totalLoaned: 0,
            totalInterest: 0,
            totalCollected: 0,
            totalOutstanding: 0,
            statusCounts: {
                [LoanStatus.Paid]: 0,
                [LoanStatus.Overdue]: 0,
                [LoanStatus.Upcoming]: 0,
            },
        };

        return processedLoans.reduce((summary, loan) => {
            summary.totalLoaned += loan.loanAmount;
            summary.totalInterest += loan.loanAmount * loan.interestRate;
            summary.totalCollected += loan.totalPaid;
            summary.totalOutstanding += loan.balance > 0 ? loan.balance : 0;
            summary.statusCounts[loan.status]++;
            return summary;
        }, initialSummary);

    }, [processedLoans]);

    const addPayment = useCallback((loanId: string, amount: number) => {
        setLoans(prevLoans => prevLoans.map(loan => {
            if (loan.id === loanId) {
                const newPayment: Payment = {
                    id: `P-${loan.memberId}-${loan.payments.length + 1}`,
                    amount,
                    date: new Date(),
                };
                return { ...loan, payments: [...loan.payments, newPayment] };
            }
            return loan;
        }));
    }, []);

    const updateNotes = useCallback((loanId: string, notes: string) => {
        setLoans(prevLoans => prevLoans.map(loan =>
            loan.id === loanId ? { ...loan, notes } : loan
        ));
    }, []);

    return { loans: processedLoans, summaryData, addPayment, updateNotes };
};
