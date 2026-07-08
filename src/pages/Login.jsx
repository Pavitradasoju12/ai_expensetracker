import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Zap, Eye, EyeOff, TrendingUp } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import Spinner from '../components/Spinner.jsx';

const inputStyle = {
    width: '100%', background: '#0a0d14', border: '1px solid #2d3748',
    borderRadius: '12px', padding: '12px 16px', color: 'white', fontSize: '14px', outline: 'none',
};

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ email: '', password: '' });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await login(form.email, form.password);
            toast.success('Welcome back!');
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Login failed');
        } finally {
            setLoading(false);
        }
    };

    const focusIn = e => { e.target.style.border = '1px solid #06b6d4'; e.target.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.1)'; };
    const focusOut = e => { e.target.style.border = '1px solid #2d3748'; e.target.style.boxShadow = 'none'; };

    return (
        <div className="min-h-screen flex" style={{ background: '#0f1117' }}>
            {/* Form Panel */}
            <div className="flex-1 flex flex-col px-8 sm:px-12 lg:px-16 py-10">
                <div className="flex items-center gap-3">
                    <div className="h-9 w-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' }}>
                        <Zap size={16} className="text-white" strokeWidth={2.5} />
                    </div>
                    <span className="font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '17px' }}>ExpenseAI</span>
                </div>

                <div className="flex-1 flex items-center justify-center py-12">
                    <div style={{ width: '100%', maxWidth: '400px' }}>
                        <h2 className="text-3xl font-bold text-white mb-2 tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Sign in</h2>
                        <p className="mb-8 text-sm" style={{ color: '#64748b' }}>Welcome back — let's check your finances</p>

                        <form onSubmit={onSubmit} className="space-y-5">
                            <div>
                                <label className="block text-xs font-medium mb-2" style={{ color: '#94a3b8' }}>Email</label>
                                <input type="email" required placeholder="you@example.com"
                                    value={form.email} onChange={e => setForm({ ...form, email: e.target.value })}
                                    style={inputStyle} onFocus={focusIn} onBlur={focusOut} />
                            </div>
                            <div>
                                <label className="block text-xs font-medium mb-2" style={{ color: '#94a3b8' }}>Password</label>
                                <div style={{ position: 'relative' }}>
                                    <input type={showPassword ? 'text' : 'password'} required placeholder="••••••••"
                                        value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                                        style={{ ...inputStyle, paddingRight: '48px' }} onFocus={focusIn} onBlur={focusOut} />
                                    <button type="button" onClick={() => setShowPassword(v => !v)}
                                        style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', background: 'none', border: 'none', cursor: 'pointer' }}>
                                        {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                                    </button>
                                </div>
                            </div>
                            <button type="submit" disabled={loading}
                                className="w-full inline-flex items-center justify-center gap-2 font-semibold py-3 rounded-xl transition disabled:opacity-60"
                                style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', color: 'white', fontSize: '14px', boxShadow: '0 4px 20px rgba(6,182,212,0.3)' }}>
                                {loading ? <><Spinner size="sm" /> Signing in...</> : 'Sign in'}
                            </button>
                        </form>

                        <p className="text-center mt-8 text-sm" style={{ color: '#64748b' }}>
                            Don't have an account?{' '}
                            <Link to="/register" className="font-semibold" style={{ color: '#06b6d4' }}>Create one</Link>
                        </p>
                    </div>
                </div>

                <div className="flex gap-5 text-xs" style={{ color: '#475569' }}>
                    {['Privacy', 'Terms', 'Help'].map(l => <a key={l} className="cursor-pointer transition" style={{ color: '#475569' }}>{l}</a>)}
                </div>
            </div>

            {/* Right Panel */}
            <div className="hidden lg:flex lg:w-[45%] relative overflow-hidden" style={{ background: '#0a0d14', borderLeft: '1px solid #1e2535' }}>
                <div className="absolute inset-0" style={{
                    backgroundImage: 'linear-gradient(#1e2535 1px, transparent 1px), linear-gradient(90deg, #1e2535 1px, transparent 1px)',
                    backgroundSize: '40px 40px',
                }}>
                    <div className="absolute" style={{ top: '20%', left: '30%', width: '300px', height: '300px', background: 'radial-gradient(circle, rgba(6,182,212,0.15) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(20px)' }} />
                    <div className="absolute" style={{ bottom: '25%', right: '20%', width: '200px', height: '200px', background: 'radial-gradient(circle, rgba(139,92,246,0.12) 0%, transparent 70%)', borderRadius: '50%', filter: 'blur(20px)' }} />
                </div>

                <div className="relative z-10 flex items-center justify-center w-full p-12">
                    <div className="space-y-4 w-full max-w-xs">
                        <div className="rounded-2xl p-5" style={{ background: '#141824', border: '1px solid #1e2535', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}>
                            <div className="text-xs font-medium mb-1" style={{ color: '#64748b' }}>Total Balance</div>
                            <div className="text-3xl font-bold text-white mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>$12,547.30</div>
                            <div className="flex items-center gap-1.5 text-xs" style={{ color: '#34d399' }}>
                                <TrendingUp size={11} /><span className="font-semibold">+8.2%</span>
                                <span style={{ color: '#64748b' }}>this month</span>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                            {[{ label: 'Income', val: '$6.3k', color: '#34d399' }, { label: 'Spent', val: '$2.4k', color: '#fb7185' }].map(s => (
                                <div key={s.label} className="rounded-xl p-4" style={{ background: '#141824', border: '1px solid #1e2535' }}>
                                    <div className="text-xs mb-1" style={{ color: '#64748b' }}>{s.label}</div>
                                    <div className="text-lg font-bold" style={{ color: s.color, fontFamily: 'Space Grotesk, sans-serif' }}>{s.val}</div>
                                </div>
                            ))}
                        </div>
                        <div className="rounded-xl p-4" style={{ background: 'rgba(6,182,212,0.06)', border: '1px solid rgba(6,182,212,0.2)' }}>
                            <div className="flex items-start gap-3">
                                <div className="h-8 w-8 rounded-lg flex items-center justify-center shrink-0" style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' }}>
                                    <Zap size={14} className="text-white" />
                                </div>
                                <div>
                                    <div className="text-xs font-semibold mb-0.5" style={{ color: '#06b6d4' }}>AI Insight</div>
                                    <p className="text-xs leading-relaxed" style={{ color: '#94a3b8' }}>Cut 2 coffees/week → save $32/mo</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="absolute bottom-12 left-12 right-12 z-10">
                    <h3 className="text-2xl font-bold text-white mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Know where every dollar goes.</h3>
                    <p className="text-sm" style={{ color: '#64748b' }}>AI-powered insights, real-time tracking.</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
