const EmptyState = ({ icon: Icon, title, description, action }) => (
    <div className="flex flex-col items-center justify-center py-16 text-center">
        {Icon && (
            <div className="h-16 w-16 rounded-2xl flex items-center justify-center mb-4"
                style={{ background: '#1e2535', border: '1px solid #2d3748' }}>
                <Icon size={28} style={{ color: '#475569' }} />
            </div>
        )}
        <h3 className="text-base font-semibold text-white mb-1">{title}</h3>
        {description && <p className="text-sm mb-5" style={{ color: '#64748b' }}>{description}</p>}
        {action && <div>{action}</div>}
    </div>
);

export default EmptyState;
