import { useEffect, useMemo, useState } from 'react';
import { Plus, Search, Pencil, Trash2, Sparkles, X, ChevronLeft, ChevronRight } from 'lucide-react';
import toast from 'react-hot-toast';
import api from '../lib/axios.js';
import { API_PATHS } from '../utils/apiPaths.js';
import { useAuth } from '../context/AuthContext.jsx';
import { formatCurrency, formatDate } from '../utils/format.js';
import Button from '../components/ui/Button.jsx';
import Modal from '../components/ui/Modal.jsx';
import CategoryBadge from '../components/CategoryBadge.jsx';
import StatusPill from '../components/StatusPill.jsx';
import EmptyState from '../components/EmptyState.jsx';
import Spinner from '../components/Spinner.jsx';
import TransactionForm from '../components/TransactionForm.jsx';
import TransactionTrendChart from '../components/charts/TransactionTrendChart.jsx';

const Transactions = () => {
    const { user } = useAuth();
    const currency = user?.currency || 'USD';
    const [allTransactions, setAllTransactions] = useState([]);
    const [categories, setCategories] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({ search: '', type: '', categoryId: '' });
    const [modalOpen, setModalOpen] = useState(false);
    const [editing, setEditing] = useState(null);
    const [analysis, setAnalysis] = useState(null);
    const [analysisLoading, setAnalysisLoading] = useState(false);
    const [timeRange, setTimeRange] = useState('monthly');
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 20;

    const fetchData = async () => {
        const params = { limit: 2000 };
        if (filters.search) params.search = filters.search;
        if (filters.categoryId) params.categoryId = filters.categoryId;
        try {
            setLoading(true);
            const [tRes, cRes] = await Promise.all([
                api.get(API_PATHS.TRANSACTIONS.LIST, { params }),
                api.get(API_PATHS.CATEGORIES.LIST),
            ]);
            setAllTransactions(tRes.data);
            setCategories(cRes.data);
        } catch (err) {
            toast.error('Failed to load transactions');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, [filters.search, filters.categoryId]);

    useEffect(() => {
        setPage(1);
    }, [filters.search, filters.type, filters.categoryId]);

    const transactions = useMemo(
        () =>
            filters.type
                ? allTransactions.filter((t) => t.type === filters.type)
                : allTransactions,
        [allTransactions, filters.type]
    );

    const counts = useMemo(
        () => ({
            all: allTransactions.length,
            income: allTransactions.filter((t) => t.type === 'income').length,
            expense: allTransactions.filter((t) => t.type === 'expense').length,
        }),
        [allTransactions]
    );

    const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    const trendData = useMemo(() => {
        const now = new Date();
        const txnKey = (t) => (t.transaction_date || '').split('T')[0];
        const addAmount = (entry, t) => {
            const amount = parseFloat(t.amount);
            if (t.type === 'income') entry.income += amount;
            else entry.expense += amount;
        };

        if (timeRange === '30d' || timeRange === '3m') {
            const totalDays = timeRange === '30d' ? 30 : 90;
            const buckets = [];
            for (let i = totalDays - 1; i >= 0; i--) {
                const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
                const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
                const label = `${d.getMonth() + 1}/${d.getDate()}`;
                buckets.push({ key, label, income: 0, expense: 0 });
            }
            const map = new Map(buckets.map((b) => [b.key, b]));
            allTransactions.forEach((t) => {
                const entry = map.get(txnKey(t));
                if (entry) addAmount(entry, t);
            });
            return buckets;
        }

        if (timeRange === 'monthly') {
            const buckets = [];
            for (let i = 11; i >= 0; i--) {
                const d = new Date(now.getFullYear(), now.getMonth() - i, 1);
                const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
                const label = `${MONTH_NAMES[d.getMonth()]} ${String(d.getFullYear()).slice(2)}`;
                buckets.push({ key, label, income: 0, expense: 0 });
            }
            const map = new Map(buckets.map((b) => [b.key, b]));
            allTransactions.forEach((t) => {
                const [year, month] = txnKey(t).split('-');
                const entry = map.get(`${year}-${month}`);
                if (entry) addAmount(entry, t);
            });
            return buckets;
        }

        if (timeRange === 'yearly') {
            const buckets = [];
            for (let i = 4; i >= 0; i--) {
                const y = String(now.getFullYear() - i);
                buckets.push({ key: y, label: y, income: 0, expense: 0 });
            }
            const map = new Map(buckets.map((b) => [b.key, b]));
            allTransactions.forEach((t) => {
                const year = txnKey(t).split('-')[0];
                const entry = map.get(year);
                if (entry) addAmount(entry, t);
            });
            return buckets;
        }

        return [];
    }, [allTransactions, timeRange]);

    const chartInterval = timeRange === '30d' ? 3 : timeRange === '3m' ? 10 : 0;

    const totalPages = Math.max(1, Math.ceil(transactions.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const startIdx = (safePage - 1) * PAGE_SIZE;
    const paginated = transactions.slice(startIdx, startIdx + PAGE_SIZE);

    const getPageNumbers = () => {
        if (totalPages <= 7) {
            return Array.from({ length: totalPages }, (_, i) => i + 1);
        }
        if (safePage <= 4) return [1, 2, 3, 4, 5, '…', totalPages];
        if (safePage >= totalPages - 3) {
            return [1, '…', totalPages - 4, totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        }
        return [1, '…', safePage - 1, safePage, safePage + 1, '…', totalPages];
    };

    const onEdit = (t) => {
        setEditing(t);
        setModalOpen(true);
    };
    const onCreate = () => {
        setEditing(null);
        setModalOpen(true);
    };
    const onDelete = async (id) => {
        if (!confirm('Delete this transaction?')) return;
        try {
            await api.delete(API_PATHS.TRANSACTIONS.DELETE(id));
            toast.success('Transaction deleted');
            fetchData();
        } catch (err) {
            toast.error('Failed to delete');
        }
    };
    const onSaved = () => {
        setModalOpen(false);
        fetchData();
    };

    const generateInsight = async () => {
        if (transactions.length === 0) {
            toast.error('No transactions to analyze');
            return;
        }

        setAnalysisLoading(true);

        try {
            const res = await api.get(API_PATHS.TRANSACTIONS.ANALYZE);

            setAnalysis({
                insight: `${res.data.summary}

Key Observations:
${res.data.observations.map((o) => `• ${o}`).join('\n')}

Recommendations:
${res.data.recommendations.map((r) => `• ${r}`).join('\n')}`,
                highlight: 'AI Generated',
            });

            toast.success('Analysis generated!');
        } catch (err) {
            console.error(err);
            toast.error(err.response?.data?.message || 'Failed to analyze');
        } finally {
            setAnalysisLoading(false);
        }
    };

    const tabs = [
        { value: '', label: 'All', count: counts.all, badgeStyle: { background: '#1e2535', color: '#94a3b8' } },
        { value: 'income', label: 'Income', count: counts.income, badgeStyle: { background: 'rgba(16,185,129,0.12)', color: '#34d399' } },
        { value: 'expense', label: 'Expense', count: counts.expense, badgeStyle: { background: 'rgba(244,63,94,0.12)', color: '#fb7185' } },
    ];

    return (
        <div className="space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        Transactions
                    </h1>
                    <p className="text-sm mt-1.5" style={{ color: '#64748b' }}>
                        All your income and expenses
                    </p>
                </div>
                <Button onClick={onCreate}>
                    <Plus size={16} /> Add Transaction
                </Button>
            </div>

            <div className="rounded-2xl p-6" style={{ background: '#141824', border: '1px solid #1e2535' }}>
                <div className="mb-5 flex items-center justify-between gap-3">
                    <div>
                        <h2 className="text-base font-semibold text-white" style={{ fontFamily: 'Space Grotesk,sans-serif' }}>
                            Transaction Trend
                        </h2>
                        <p className="text-xs mt-1" style={{ color: '#64748b' }}>
                            Income vs expenses over time
                        </p>
                    </div>
                    <div className="flex items-center gap-1 p-1 rounded-xl shrink-0" style={{ background: '#1e2535' }}>
                        {[
                            { value: '30d', label: '30D' },
                            { value: '3m', label: '3M' },
                            { value: 'monthly', label: 'Monthly' },
                            { value: 'yearly', label: 'Yearly' },
                        ].map((r) => (
                            <button
                                key={r.value}
                                onClick={() => setTimeRange(r.value)}
                                className={`px-3 py-1 rounded-full text-xs font-medium transition ${
                                    timeRange === r.value ? 'bg-slate-700 text-white' : 'text-slate-400'
                                }`}
                            >
                                {r.label}
                            </button>
                        ))}
                    </div>
                </div>
                <TransactionTrendChart data={trendData} currency={currency} interval={chartInterval} />
            </div>

            <div className="rounded-2xl p-6" style={{ background: '#141824', border: '1px solid #1e2535' }}>
                {!analysis ? (
                    <div className="flex items-center justify-between gap-3">
                        <div>
                            <h3 className="font-semibold text-white flex items-center gap-2">
                                <Sparkles size={16} style={{ color: '#06b6d4' }} />
                                AI Spending Insight
                            </h3>
                            <p className="text-xs mt-1" style={{ color: '#64748b' }}>
                                Get an AI-generated summary of your spending habits
                            </p>
                        </div>
                        <Button onClick={generateInsight} disabled={analysisLoading}>
                            <Sparkles size={16} />
                            {analysisLoading ? 'Analyzing...' : 'Generate Insight'}
                        </Button>
                    </div>
                ) : (
                    <div className="flex items-start gap-4">
                        <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                                <h3 className="font-semibold text-white">AI Spending Insight</h3>
                                {analysis.highlight && (
                                    <span className="inline-flex items-center bg-violet-50 text-violet-700 text-xs font-medium px-2.5 py-0.5 rounded-full">
                                        {analysis.highlight}
                                    </span>
                                )}
                            </div>
                            <p className="text-sm leading-relaxed whitespace-pre-line" style={{ color: '#e2e8f0' }}>
                                {analysis.insight}
                            </p>
                            <button
                                onClick={generateInsight}
                                disabled={analysisLoading}
                                className="mt-3 text-xs font-medium transition disabled:opacity-50"
                                style={{ color: '#06b6d4' }}
                            >
                                {analysisLoading ? 'Re-analyzing...' : 'Re-analyze'}
                            </button>
                        </div>
                        <button onClick={() => setAnalysis(null)} className="text-slate-400 hover:text-slate-200 shrink-0 p-1" title="Dismiss">
                            <X size={16} />
                        </button>
                    </div>
                )}
            </div>

            <div className="rounded-2xl p-5" style={{ background: '#141824', border: '1px solid #1e2535' }}>
                <div className="flex flex-col lg:flex-row lg:items-center gap-3 mb-5">
                    <div className="relative flex-1">
                        <Search size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input
                            value={filters.search}
                            onChange={(e) => setFilters({ ...filters, search: e.target.value })}
                            placeholder="Search description or notes..."
                            className="w-full pl-10 pr-4 py-2 rounded-full border text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent"
                            style={{ borderColor: '#2d3748', background: '#0f1117' }}
                        />
                    </div>

                    <div className="flex items-center gap-1 p-1 rounded-full shrink-0" style={{ background: '#1e2535' }}>
                        {tabs.map((tab) => (
                            <button
                                key={tab.value}
                                onClick={() => setFilters({ ...filters, type: tab.value })}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-medium transition ${
                                    filters.type === tab.value ? 'bg-slate-700 text-white' : 'text-slate-400'
                                }`}
                            >
                                {tab.label}
                                <span className="px-1.5 py-0.5 rounded-full text-[10px] font-semibold" style={tab.badgeStyle}>
                                    {tab.count}
                                </span>
                            </button>
                        ))}
                    </div>

                    <select
                        value={filters.categoryId}
                        onChange={(e) => setFilters({ ...filters, categoryId: e.target.value })}
                        className="px-4 py-2 rounded-full border text-sm text-white focus:outline-none focus:ring-2 focus:ring-violet-500 focus:border-transparent shrink-0"
                        style={{ borderColor: '#2d3748', background: '#0f1117' }}
                    >
                        <option value="">All Categories</option>
                        {categories.map((c) => (
                            <option key={c.id} value={c.id}>
                                {c.name}
                            </option>
                        ))}
                    </select>
                </div>

                {loading ? (
                    <div className="flex justify-center py-16">
                        <Spinner />
                    </div>
                ) : transactions.length === 0 ? (
                    <EmptyState
                        icon={Search}
                        title="No transactions found"
                        description="Try adjusting your filters or add a new transaction."
                    />
                ) : (
                    <>
                        <div className="overflow-x-auto">
                            <table className="w-full text-sm">
                                <thead>
                                    <tr className="text-left" style={{ borderBottom: '1px solid #1e2535' }}>
                                        <th className="pb-3 font-medium" style={{ color: '#64748b' }}>Description</th>
                                        <th className="pb-3 font-medium" style={{ color: '#64748b' }}>Category</th>
                                        <th className="pb-3 font-medium" style={{ color: '#64748b' }}>Date</th>
                                        <th className="pb-3 font-medium" style={{ color: '#64748b' }}>Type</th>
                                        <th className="pb-3 font-medium text-right" style={{ color: '#64748b' }}>Amount</th>
                                        <th className="pb-3 font-medium text-right" style={{ color: '#64748b' }}>Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {paginated.map((t) => (
                                        <tr key={t.id} style={{ borderBottom: '1px solid #1e2535' }}>
                                            <td className="py-3 text-white">{t.description}</td>
                                            <td className="py-3">
                                                <CategoryBadge category={t.category} />
                                            </td>
                                            <td className="py-3" style={{ color: '#94a3b8' }}>
                                                {formatDate(t.transaction_date)}
                                            </td>
                                            <td className="py-3">
                                                <StatusPill status={t.type} />
                                            </td>
                                            <td
                                                className="py-3 text-right font-medium"
                                                style={{ color: t.type === 'income' ? '#34d399' : '#fb7185' }}
                                            >
                                                {t.type === 'income' ? '+' : '-'}
                                                {formatCurrency(t.amount, currency)}
                                            </td>
                                            <td className="py-3">
                                                <div className="flex items-center justify-end gap-1">
                                                    <button
                                                        onClick={() => onEdit(t)}
                                                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition"
                                                        title="Edit"
                                                    >
                                                        <Pencil size={14} />
                                                    </button>
                                                    <button
                                                        onClick={() => onDelete(t.id)}
                                                        className="p-1.5 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-slate-700 transition"
                                                        title="Delete"
                                                    >
                                                        <Trash2 size={14} />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {totalPages > 1 && (
                            <div className="flex items-center justify-between mt-5 pt-4" style={{ borderTop: '1px solid #1e2535' }}>
                                <p className="text-xs" style={{ color: '#64748b' }}>
                                    Showing {startIdx + 1}-{Math.min(startIdx + PAGE_SIZE, transactions.length)} of {transactions.length}
                                </p>
                                <div className="flex items-center gap-1">
                                    <button
                                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                                        disabled={safePage === 1}
                                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition disabled:opacity-30 disabled:hover:bg-transparent"
                                    >
                                        <ChevronLeft size={16} />
                                    </button>
                                    {getPageNumbers().map((n, i) =>
                                        n === '…' ? (
                                            <span key={`ellipsis-${i}`} className="px-2 text-xs" style={{ color: '#64748b' }}>
                                                …
                                            </span>
                                        ) : (
                                            <button
                                                key={n}
                                                onClick={() => setPage(n)}
                                                className={`min-w-[28px] h-7 rounded-lg text-xs font-medium transition ${
                                                    safePage === n ? 'bg-slate-700 text-white' : 'text-slate-400 hover:bg-slate-700 hover:text-white'
                                                }`}
                                            >
                                                {n}
                                            </button>
                                        )
                                    )}
                                    <button
                                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                                        disabled={safePage === totalPages}
                                        className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-700 transition disabled:opacity-30 disabled:hover:bg-transparent"
                                    >
                                        <ChevronRight size={16} />
                                    </button>
                                </div>
                            </div>
                        )}
                    </>
                )}
            </div>

            <Modal open={modalOpen} onClose={() => setModalOpen(false)} title={editing ? 'Edit Transaction' : 'Add Transaction'}>
                <TransactionForm transaction={editing} categories={categories} onSaved={onSaved} onCancel={() => setModalOpen(false)} />
            </Modal>
        </div>
    );
};

export default Transactions;