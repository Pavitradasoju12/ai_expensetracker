import {
    ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
} from 'recharts';
import { formatMonth, formatCurrency } from '../../utils/format.js';

const CustomTooltip = ({ active, payload, label, currency }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-xl p-3" style={{ background: '#1e2535', border: '1px solid #2d3748', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
            <p className="text-xs font-semibold mb-2" style={{ color: '#94a3b8' }}>{label}</p>
            {payload.map((p) => (
                <div key={p.dataKey} className="flex items-center gap-2 text-xs">
                    <div className="h-2 w-2 rounded-full" style={{ background: p.color }} />
                    <span style={{ color: '#94a3b8' }}>{p.dataKey}:</span>
                    <span className="font-semibold text-white">{formatCurrency(p.value, currency)}</span>
                </div>
            ))}
        </div>
    );
};

const MonthlyTrendChart = ({ data, currency }) => {
    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-64 text-sm" style={{ color: '#475569' }}>No data yet</div>;
    }

    const formatted = data.map((d) => ({
        month: formatMonth(d.month),
        income: parseFloat(d.income),
        expense: parseFloat(d.expense),
    }));

    return (
        <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={formatted} barCategoryGap="35%" barGap={6}>
                    <defs>
                        <linearGradient id="incomeGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#06b6d4" />
                            <stop offset="100%" stopColor="#3b82f6" />
                        </linearGradient>
                        <linearGradient id="expenseGrad" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="#f43f5e" />
                            <stop offset="100%" stopColor="#be123c" />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2535" vertical={false} />
                    <XAxis dataKey="month" tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} width={48} />
                    <Tooltip content={<CustomTooltip currency={currency} />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                    <Legend wrapperStyle={{ fontSize: 12, paddingTop: 12, color: '#64748b' }} iconType="circle"
                        payload={[
                            { value: 'income', type: 'circle', color: '#06b6d4' },
                            { value: 'expense', type: 'circle', color: '#f43f5e' },
                        ]} />
                    <Bar dataKey="income" fill="url(#incomeGrad)" radius={[6, 6, 6, 6]} background={{ fill: '#1a2030', radius: 6 }} />
                    <Bar dataKey="expense" fill="url(#expenseGrad)" radius={[6, 6, 6, 6]} background={{ fill: '#1a2030', radius: 6 }} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    );
};

export default MonthlyTrendChart;
