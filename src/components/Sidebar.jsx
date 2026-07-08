import { NavLink } from 'react-router-dom';
import {
    LayoutDashboard,
    ArrowLeftRight,
    Folder,
    Target,
    Sparkles,
    Zap,
    LogOut,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

const navItems = [
    { to: '/', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/transactions', label: 'Transactions', icon: ArrowLeftRight },
    { to: '/categories', label: 'Categories', icon: Folder },
    { to: '/budgets', label: 'Budgets', icon: Target },
    { to: '/insights', label: 'AI Insights', icon: Sparkles },
];

const Sidebar = () => {
    const { user, logout } = useAuth();
    const initial = user?.name?.[0]?.toUpperCase() || 'U';

    return (
        <aside className="w-64 hidden lg:flex flex-col shrink-0" style={{ background: '#0a0d14', borderRight: '1px solid #1e2535' }}>
            {/* Logo */}
            <div className="h-16 flex items-center gap-3 px-6" style={{ borderBottom: '1px solid #1e2535' }}>
                <div className="h-8 w-8 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' }}>
                    <Zap size={15} className="text-white" strokeWidth={2.5} />
                </div>
                <span className="font-semibold text-white tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '16px' }}>
                    ExpenseAI
                </span>
            </div>

            {/* Nav */}
            <nav className="flex-1 p-3 space-y-1 mt-2">
                {navItems.map(({ to, label, icon: Icon }) => (
                    <NavLink
                        key={to}
                        to={to}
                        end={to === '/'}
                        className={({ isActive }) =>
                            `flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                                isActive
                                    ? 'text-white'
                                    : 'text-slate-500 hover:text-slate-300'
                            }`
                        }
                        style={({ isActive }) => isActive ? { background: '#1e2535' } : {}}
                    >
                        {({ isActive }) => (
                            <>
                                <div className={`h-8 w-8 rounded-lg flex items-center justify-center shrink-0 transition-all ${isActive ? '' : ''}`}
                                    style={isActive ? { background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' } : { background: '#141824' }}>
                                    <Icon size={16} strokeWidth={isActive ? 2.5 : 1.75} className={isActive ? 'text-white' : 'text-slate-500'} />
                                </div>
                                {label}
                            </>
                        )}
                    </NavLink>
                ))}
            </nav>

            {/* User */}
            <div className="p-3 m-3 rounded-xl" style={{ background: '#141824', border: '1px solid #1e2535' }}>
                <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full flex items-center justify-center text-white font-bold text-sm shrink-0"
                        style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' }}>
                        {initial}
                    </div>
                    <div className="flex-1 min-w-0">
                        <div className="text-sm font-semibold text-white truncate">{user?.name || 'User'}</div>
                        <div className="text-xs truncate" style={{ color: '#64748b' }}>{user?.email}</div>
                    </div>
                    <button
                        onClick={logout}
                        title="Logout"
                        className="p-1.5 rounded-lg transition shrink-0"
                        style={{ color: '#64748b' }}
                        onMouseEnter={e => { e.currentTarget.style.color = '#f87171'; e.currentTarget.style.background = '#2d1a1a'; }}
                        onMouseLeave={e => { e.currentTarget.style.color = '#64748b'; e.currentTarget.style.background = 'transparent'; }}
                    >
                        <LogOut size={15} />
                    </button>
                </div>
            </div>
        </aside>
    );
};

export default Sidebar;
