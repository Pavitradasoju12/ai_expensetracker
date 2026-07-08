import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Wallet, TrendingUp, TrendingDown, PiggyBank, ArrowRight, Target } from 'lucide-react';
import api from '../lib/axios.js';
import { API_PATHS } from '../utils/apiPaths.js';
import { useAuth } from '../context/AuthContext.jsx';
import { formatCurrency, formatDate } from '../utils/format.js';
import KpiCard from '../components/KpiCard.jsx';
import CategoryBadge from '../components/CategoryBadge.jsx';
import MonthlyTrendChart from '../components/charts/MonthlyTrendChart.jsx';
import CategoryBreakdownChart from '../components/charts/CategoryBreakdownChart.jsx';
import Spinner from '../components/Spinner.jsx';

const card = { background: '#141824', border: '1px solid #1e2535' };

const Dashboard = () => {
    const { user } = useAuth();
    const currency = user?.currency || 'USD';
    const [summary, setSummary] = useState(null);
    const [trend, setTrend] = useState([]);
    const [breakdown, setBreakdown] = useState([]);
    const [recent, setRecent] = useState([]);
    const [budgets, setBudgets] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const load = async () => {
            try {
                const [s, t, b, r, bd] = await Promise.all([
                    api.get(API_PATHS.DASHBOARD.SUMMARY),
                    api.get(API_PATHS.DASHBOARD.MONTHLY_TREND),
                    api.get(API_PATHS.DASHBOARD.CATEGORY_BREAKDOWN),
                    api.get(API_PATHS.TRANSACTIONS.LIST, { params: { limit: 5 } }),
                    api.get(API_PATHS.BUDGETS.LIST),
                ]);
                setSummary(s.data);
                setTrend(t.data);
                setBreakdown(b.data);
                setRecent(r.data);
                setBudgets(bd.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        load();
    }, []);

    const totalSpent = budgets.reduce((sum, b) => sum + parseFloat(b.spent), 0);
    const totalBudget = budgets.reduce((sum, b) => sum + parseFloat(b.amount), 0);
    const aggPct = totalBudget > 0 ? (totalSpent / totalBudget) * 100 : 0;
    const aggColor = aggPct >= 100 ? '#f43f5e' : aggPct >= 70 ? '#f59e0b' : '#10b981';

    if (loading || !summary) {
        return <div className="flex justify-center py-16"><Spinner size="lg" /></div>;
    }

    return (
        <div className="space-y-6">
            {/* Header */}
            <div>
                <h1 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Dashboard</h1>
                <p className="text-sm mt-1" style={{ color: '#64748b' }}>Your financial overview for this month</p>
            </div>

            {/* KPIs */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <KpiCard label="Balance" value={formatCurrency(summary.balance, currency)} icon={Wallet} accent="blue" />
                <KpiCard label="Income" value={formatCurrency(summary.incomeThisMonth, currency)} delta={summary.incomeDelta} icon={TrendingUp} accent="emerald" />
                <KpiCard label="Expenses" value={formatCurrency(summary.expenseThisMonth, currency)} delta={summary.expenseDelta} icon={TrendingDown} accent="rose" />
                <KpiCard label="Savings Rate" value={`${summary.savingsRate.toFixed(1)}%`} icon={PiggyBank} accent="violet" />
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2 rounded-2xl p-6" style={card}>
                    <div className="mb-5">
                        <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Monthly Trend</h2>
                        <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>Income vs expenses · last 6 months</p>
                    </div>
                    <MonthlyTrendChart data={trend} currency={currency} />
                </div>
                <div className="rounded-2xl p-6" style={card}>
                    <div className="mb-5">
                        <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Top Categories</h2>
                        <p className="text-xs mt-0.5" style={{ color: '#64748b' }}>Spending this month</p>
                    </div>
                    <CategoryBreakdownChart data={breakdown} currency={currency} />
                </div>
            </div>

            {/* Bottom Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                {/* Recent Transactions */}
                <div className="lg:col-span-7 rounded-2xl p-6" style={card}>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Recent Transactions</h2>
                        <Link to="/transactions" className="inline-flex items-center gap-1 text-xs font-medium transition" style={{ color: '#06b6d4' }}>
                            View all <ArrowRight size={12} />
                        </Link>
                    </div>
                    {recent.length === 0 ? (
                        <p className="text-sm py-6 text-center" style={{ color: '#475569' }}>No transactions yet.</p>
                    ) : (
                        <div className="space-y-1">
                            {recent.map((t) => (
                                <div key={t.id} className="flex items-center justify-between p-3 rounded-xl transition"
                                    style={{ cursor: 'default' }}
                                    onMouseEnter={e => e.currentTarget.style.background = '#1a2030'}
                                    onMouseLeave={e => e.currentTarget.style.background = 'transparent'}>
                                    <div className="flex items-center gap-3 min-w-0">
                                        <CategoryBadge icon={t.category_icon} color={t.category_color} size="sm" />
                                        <div className="min-w-0">
                                            <div className="text-sm font-medium text-white truncate">
                                                {t.description || t.category_name || 'Untitled'}
                                            </div>
                                            <div className="text-xs" style={{ color: '#64748b' }}>
                                                {t.category_name || 'Uncategorized'} · {formatDate(t.transaction_date)}
                                            </div>
                                        </div>
                                    </div>
                                    <span className={`text-sm font-bold shrink-0 ${t.type === 'income' ? '' : ''}`}
                                        style={{ color: t.type === 'income' ? '#34d399' : '#fb7185' }}>
                                        {t.type === 'income' ? '+' : '-'}{formatCurrency(t.amount, currency)}
                                    </span>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Budget Status */}
                <div className="lg:col-span-5 rounded-2xl p-6" style={card}>
                    <div className="mb-5 flex items-center justify-between">
                        <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Budget Status</h2>
                        <Link to="/budgets" className="inline-flex items-center gap-1 text-xs font-medium" style={{ color: '#06b6d4' }}>
                            View all <ArrowRight size={12} />
                        </Link>
                    </div>

                    {budgets.length === 0 ? (
                        <div className="flex flex-col items-center justify-center py-8 text-center">
                            <div className="h-12 w-12 rounded-xl flex items-center justify-center mb-3" style={{ background: '#1e2535' }}>
                                <Target size={20} style={{ color: '#475569' }} />
                            </div>
                            <p className="text-sm font-semibold text-white mb-1">No budgets yet</p>
                            <Link to="/budgets" className="text-xs font-medium" style={{ color: '#06b6d4' }}>Create one →</Link>
                        </div>
                    ) : (
                        <>
                            <div className="mb-5">
                                <div className="flex items-baseline justify-between mb-2">
                                    <div>
                                        <div className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                                            {formatCurrency(totalSpent, currency)}
                                        </div>
                                        <div className="text-xs mt-0.5" style={{ color: '#64748b' }}>
                                            of {formatCurrency(totalBudget, currency)} total
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-sm font-bold" style={{ color: aggColor }}>{aggPct.toFixed(0)}%</div>
                                        <div className="text-xs" style={{ color: '#64748b' }}>used</div>
                                    </div>
                                </div>
                                <div className="h-2 rounded-full overflow-hidden" style={{ background: '#1e2535' }}>
                                    <div className="h-full rounded-full transition-all" style={{ width: `${Math.min(aggPct, 100)}%`, backgroundColor: aggColor, boxShadow: `0 0 8px ${aggColor}66` }} />
                                </div>
                            </div>
                            <div className="space-y-4">
                                {budgets.slice(0, 4).map((b) => {
                                    const spent = parseFloat(b.spent);
                                    const total = parseFloat(b.amount);
                                    const pct = total > 0 ? Math.min((spent / total) * 100, 100) : 0;
                                    const color = pct >= 100 ? '#f43f5e' : pct >= 70 ? '#f59e0b' : '#10b981';
                                    return (
                                        <div key={b.id}>
                                            <div className="flex justify-between items-center text-xs mb-2">
                                                <span className="font-medium text-white truncate">{b.category_name}</span>
                                                <span className="shrink-0 ml-2" style={{ color: '#64748b' }}>
                                                    {formatCurrency(spent, currency)} / {formatCurrency(total, currency)}
                                                </span>
                                            </div>
                                            <div className="h-1.5 rounded-full overflow-hidden" style={{ background: '#1e2535' }}>
                                                <div className="h-full rounded-full transition-all" style={{ width: `${pct}%`, backgroundColor: color }} />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
