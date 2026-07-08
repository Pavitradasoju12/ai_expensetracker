import {
    ResponsiveContainer, AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip,
} from 'recharts';
import { formatCurrency } from '../../utils/format.js';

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

const TransactionTrendChart = ({ data, currency, interval = 0 }) => {
    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-64 text-sm" style={{ color: '#475569' }}>No data yet</div>;
    }
    return (
        <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={data}>
                    <defs>
                        <linearGradient id="incomeArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
                        </linearGradient>
                        <linearGradient id="expenseArea" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e2535" vertical={false} />
                    <XAxis dataKey="label" tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} interval={interval} />
                    <YAxis tick={{ fill: '#64748b', fontSize: 11 }} tickLine={false} axisLine={false} width={48} />
                    <Tooltip content={<CustomTooltip currency={currency} />} cursor={{ stroke: '#2d3748' }} />
                    <Area type="monotone" dataKey="income" stroke="#06b6d4" strokeWidth={2} fill="url(#incomeArea)" dot={false} />
                    <Area type="monotone" dataKey="expense" stroke="#f43f5e" strokeWidth={2} fill="url(#expenseArea)" dot={false} />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    );
};

export default TransactionTrendChart;
