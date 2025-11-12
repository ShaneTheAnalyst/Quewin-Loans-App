
export enum LoanStatus {
  Paid = 'Paid',
  Overdue = 'Overdue',
  Upcoming = 'Upcoming',
}

export interface Payment {
  id: string;
  amount: number;
  date: Date;
}

export interface Loan {
  id: string;
  memberId: string;
  memberName: string;
  loanAmount: number;
  interestRate: number;
  disbursementDate: Date;
  dueDate: Date;
  payments: Payment[];
  notes: string;
}

export interface LoanCalculations extends Loan {
  totalOwed: number;
  totalPaid: number;
  balance: number;
  status: LoanStatus;
}

export interface SummaryData {
    totalLoaned: number;
    totalInterest: number;
    totalCollected: number;
    totalOutstanding: number;
    statusCounts: {
        [key in LoanStatus]: number;
    };
}
