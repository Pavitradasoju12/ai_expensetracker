import { ResponsiveContainer, PieChart, Pie, Cell, Tooltip } from 'recharts';
import { formatCurrency } from '../../utils/format.js';

const COLORS = [
    { solid: '#06b6d4', from: '#06b6d4', to: '#3b82f6', id: 'c0' },
    { solid: '#f43f5e', from: '#f43f5e', to: '#be123c', id: 'c1' },
    { solid: '#10b981', from: '#10b981', to: '#059669', id: 'c2' },
    { solid: '#f59e0b', from: '#f59e0b', to: '#d97706', id: 'c3' },
    { solid: '#8b5cf6', from: '#8b5cf6', to: '#6d28d9', id: 'c4' },
];

const CustomTooltip = ({ active, payload, currency }) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="rounded-xl p-3" style={{ background: '#1e2535', border: '1px solid #2d3748', boxShadow: '0 10px 30px rgba(0,0,0,0.4)' }}>
            <p className="text-xs font-semibold text-white">{payload[0].name}</p>
            <p className="text-xs mt-0.5" style={{ color: '#06b6d4' }}>{formatCurrency(payload[0].value, currency)}</p>
        </div>
    );
};

const CategoryBreakdownChart = ({ data, currency }) => {
    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-64 text-sm" style={{ color: '#475569' }}>No expenses yet</div>;
    }

    const top = data.slice(0, 5);
    const formatted = top.map((d, i) => ({
        name: d.category_name,
        value: parseFloat(d.total),
        ...COLORS[i % COLORS.length],
    }));

    return (
        <div>
            <div className="h-44">
                <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <defs>
                            {COLORS.map((c) => (
                                <linearGradient key={c.id} id={c.id} x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={c.from} />
                                    <stop offset="100%" stopColor={c.to} />
                                </linearGradient>
                            ))}
                        </defs>
                        <Pie data={formatted} innerRadius={42} outerRadius={68} paddingAngle={3} dataKey="value" stroke="none">
                            {formatted.map((entry) => (
                                <Cell key={entry.name} fill={`url(#${entry.id})`} />
                            ))}
                        </Pie>
                        <Tooltip content={<CustomTooltip currency={currency} />} />
                    </PieChart>
                </ResponsiveContainer>
            </div>
            <div className="mt-3 space-y-2">
                {formatted.map((c) => (
                    <div key={c.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2 min-w-0">
                            <div className="h-2 w-2 rounded-full shrink-0" style={{ background: c.solid }} />
                            <span className="text-xs truncate" style={{ color: '#94a3b8' }}>{c.name}</span>
                        </div>
                        <span className="text-xs font-semibold text-white shrink-0 ml-2">{formatCurrency(c.value, currency)}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default CategoryBreakdownChart;
