const variants = {
    primary: {
        style: { background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', color: 'white', boxShadow: '0 4px 15px rgba(6,182,212,0.25)' },
        hover: { background: 'linear-gradient(135deg, #0891b2, #2563eb)' },
    },
    secondary: {
        style: { background: '#1e2535', color: '#e2e8f0', border: '1px solid #2d3748' },
        hover: { background: '#252d40' },
    },
    ghost: {
        style: { background: 'transparent', color: '#94a3b8' },
        hover: { background: '#1e2535', color: '#e2e8f0' },
    },
    danger: {
        style: { background: 'linear-gradient(135deg, #f43f5e, #e11d48)', color: 'white', boxShadow: '0 4px 15px rgba(244,63,94,0.25)' },
        hover: {},
    },
    outline: {
        style: { background: 'transparent', color: '#94a3b8', border: '1px solid #2d3748' },
        hover: { background: '#1e2535', color: '#e2e8f0' },
    },
};

const sizes = {
    sm: 'px-4 py-1.5 text-xs',
    md: 'px-5 py-2.5 text-sm',
    lg: 'px-6 py-3 text-base',
};

const Button = ({ variant = 'primary', size = 'md', className = '', children, ...props }) => {
    const v = variants[variant] || variants.primary;
    return (
        <button
            className={`inline-flex items-center justify-center gap-2 rounded-xl font-medium transition-all disabled:opacity-50 disabled:cursor-not-allowed ${sizes[size]} ${className}`}
            style={v.style}
            onMouseEnter={e => Object.assign(e.currentTarget.style, v.hover)}
            onMouseLeave={e => Object.assign(e.currentTarget.style, v.style)}
            {...props}
        >
            {children}
        </button>
    );
};

export default Button;
