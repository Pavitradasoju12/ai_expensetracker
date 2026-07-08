import { TrendingUp, TrendingDown } from 'lucide-react';

const accents = {
    violet: { from: '#8b5cf6', to: '#6d28d9', glow: 'rgba(139,92,246,0.15)' },
    orange: { from: '#f97316', to: '#ea580c', glow: 'rgba(249,115,22,0.15)' },
    emerald: { from: '#10b981', to: '#059669', glow: 'rgba(16,185,129,0.15)' },
    rose: { from: '#f43f5e', to: '#e11d48', glow: 'rgba(244,63,94,0.15)' },
    blue: { from: '#06b6d4', to: '#3b82f6', glow: 'rgba(6,182,212,0.15)' },
    amber: { from: '#f59e0b', to: '#d97706', glow: 'rgba(245,158,11,0.15)' },
    slate: { from: '#64748b', to: '#475569', glow: 'rgba(100,116,139,0.15)' },
};

const KpiCard = ({ label, value, delta, icon: Icon, accent = 'slate' }) => {
    const hasDelta = delta != null && Number.isFinite(delta);
    const positive = hasDelta && delta >= 0;
    const a = accents[accent] || accents.slate;

    return (
        <div className="rounded-2xl p-5 flex items-center gap-4" style={{ background: '#141824', border: '1px solid #1e2535' }}>
            {Icon && (
                <div className="h-12 w-12 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: `linear-gradient(135deg, ${a.from}, ${a.to})`, boxShadow: `0 4px 20px ${a.glow}` }}>
                    <Icon size={22} className="text-white" strokeWidth={2} />
                </div>
            )}
            <div className="min-w-0 flex-1">
                <p className="text-xs font-medium truncate" style={{ color: '#64748b' }}>{label}</p>
                <div className="flex items-baseline gap-2 mt-1">
                    <h3 className="text-2xl font-bold text-white tracking-tight truncate" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {value}
                    </h3>
                    {hasDelta && (
                        <span className={`text-xs font-semibold shrink-0 inline-flex items-center gap-0.5 ${positive ? 'text-emerald-400' : 'text-rose-400'}`}>
                            {positive ? <TrendingUp size={11} /> : <TrendingDown size={11} />}
                            {Math.abs(delta).toFixed(1)}%
                        </span>
                    )}
                </div>
            </div>
        </div>
    );
};

export default KpiCard;
