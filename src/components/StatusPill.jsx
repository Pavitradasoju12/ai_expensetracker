const variants = {
    income: { background: 'rgba(16,185,129,0.12)', color: '#34d399', border: '1px solid rgba(16,185,129,0.2)' },
    expense: { background: 'rgba(244,63,94,0.12)', color: '#fb7185', border: '1px solid rgba(244,63,94,0.2)' },
    neutral: { background: 'rgba(100,116,139,0.12)', color: '#94a3b8', border: '1px solid rgba(100,116,139,0.2)' },
};

const StatusPill = ({ variant = 'neutral', children }) => {
    const s = variants[variant] || variants.neutral;
    return (
        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold capitalize" style={s}>
            {children}
        </span>
    );
};

export default StatusPill;
