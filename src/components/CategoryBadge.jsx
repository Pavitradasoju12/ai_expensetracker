import { lucideIconByName } from '../utils/icons.js';

const sizes = {
    sm: { container: 'h-8 w-8 rounded-lg', icon: 14, text: 'text-xs' },
    md: { container: 'h-10 w-10 rounded-xl', icon: 18, text: 'text-sm' },
};

const CategoryBadge = ({ name, icon, color, size = 'md' }) => {
    const s = sizes[size] || sizes.md;
    const Icon = lucideIconByName(icon);
    const bg = color ? `${color}22` : '#1e2535';
    const iconColor = color || '#64748b';

    return (
        <div className="flex items-center gap-2.5 min-w-0">
            <div
                className={`${s.container} flex items-center justify-center shrink-0`}
                style={{ background: bg }}
            >
                {Icon ? (
                    <Icon size={s.icon} style={{ color: iconColor }} strokeWidth={1.75} />
                ) : (
                    <span className="text-xs font-bold" style={{ color: iconColor }}>
                        {name?.[0]?.toUpperCase() || '?'}
                    </span>
                )}
            </div>
            {name && (
                <span className={`font-medium truncate ${s.text}`} style={{ color: '#e2e8f0' }}>
                    {name}
                </span>
            )}
        </div>
    );
};

export default CategoryBadge;
