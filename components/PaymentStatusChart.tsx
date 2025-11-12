
import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { LoanStatus } from '../types';

interface PaymentStatusChartProps {
    data: { [key in LoanStatus]: number };
}

const COLORS = {
    [LoanStatus.Paid]: '#16A34A',
    [LoanStatus.Overdue]: '#DC2626',
    [LoanStatus.Upcoming]: '#F59E0B',
};

const PaymentStatusChart: React.FC<PaymentStatusChartProps> = ({ data }) => {
    const chartData = Object.entries(data).map(([name, value]) => ({ name, value }));

    return (
        <div style={{ width: '100%', height: 300 }}>
            <ResponsiveContainer>
                <PieChart>
                    <Pie
                        data={chartData}
                        cx="50%"
                        cy="50%"
                        labelLine={false}
                        outerRadius={80}
                        fill="#8884d8"
                        dataKey="value"
                        nameKey="name"
                    >
                        {chartData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[entry.name as LoanStatus]} />
                        ))}
                    </Pie>
                    <Tooltip
                        contentStyle={{
                            backgroundColor: 'rgba(31, 41, 55, 0.8)',
                            borderColor: '#4B5563',
                            borderRadius: '0.5rem',
                        }}
                    />
                    <Legend />
                </PieChart>
            </ResponsiveContainer>
        </div>
    );
};

export default PaymentStatusChart;
