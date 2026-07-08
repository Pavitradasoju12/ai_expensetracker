const Input = ({ label, error, className = '', ...props }) => {
    return (
        <div className="space-y-1.5">
            {label && <label className="block text-sm font-medium" style={{ color: '#94a3b8' }}>{label}</label>}
            <input
                className={`w-full px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none transition ${className}`}
                style={{
                    background: '#0f1117',
                    border: '1px solid #2d3748',
                    '--tw-ring-color': '#06b6d4',
                }}
                onFocus={e => { e.currentTarget.style.border = '1px solid #06b6d4'; e.currentTarget.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.1)'; }}
                onBlur={e => { e.currentTarget.style.border = '1px solid #2d3748'; e.currentTarget.style.boxShadow = 'none'; }}
                {...props}
            />
            {error && <p className="text-xs" style={{ color: '#f87171' }}>{error}</p>}
        </div>
    );
};

export default Input;
