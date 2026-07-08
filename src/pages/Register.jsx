import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { Zap, Eye, EyeOff, ChevronDown } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';
import Spinner from '../components/Spinner.jsx';

const CURRENCIES = [
    { value: 'USD', label: 'USD - US Dollar' },
    { value: 'EUR', label: 'EUR - Euro' },
    { value: 'GBP', label: 'GBP - British Pound' },
    { value: 'INR', label: 'INR - Indian Rupee' },
    { value: 'JPY', label: 'JPY - Japanese Yen' },
    { value: 'CAD', label: 'CAD - Canadian Dollar' },
    { value: 'AUD', label: 'AUD - Australian Dollar' },
];

const baseInput = {
    width: '100%', background: '#0a0d14', border: '1px solid #2d3748',
    borderRadius: '12px', padding: '12px 16px', color: 'white', fontSize: '14px', outline: 'none',
};

const Register = () => {
    const { register } = useAuth();
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', currency: 'USD' });
    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await register(form);
            toast.success('Account created!');
            navigate('/');
        } catch (err) {
            toast.error(err.response?.data?.message || 'Registration failed');
        } finally {
            setLoading(false);
        }
    };

    const fi = e => { e.target.style.border = '1px solid #06b6d4'; e.target.style.boxShadow = '0 0 0 3px rgba(6,182,212,0.1)'; };
    const fo = e => { e.target.style.border = '1px solid #2d3748'; e.target.style.boxShadow = 'none'; };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 py-12" style={{ background: '#0f1117' }}>
            <div className="w-full max-w-md">
                <div className="flex items-center gap-3 mb-10">
                    <div className="h-9 w-9 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)' }}>
                        <Zap size={16} className="text-white" strokeWidth={2.5} />
                    </div>
                    <span className="font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '17px' }}>ExpenseAI</span>
                </div>

                <h2 className="text-3xl font-bold text-white mb-2 tracking-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Create account</h2>
                <p className="mb-8 text-sm" style={{ color: '#64748b' }}>Start tracking your finances in seconds</p>

                <form onSubmit={onSubmit} className="space-y-5">
                    {[
                        { key: 'name', label: 'Name', type: 'text', ph: 'Alex' },
                        { key: 'email', label: 'Email', type: 'email', ph: 'you@example.com' },
                    ].map(f => (
                        <div key={f.key}>
                            <label className="block text-xs font-medium mb-2" style={{ color: '#94a3b8' }}>{f.label}</label>
                            <input type={f.type} required placeholder={f.ph}
                                value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                                style={baseInput} onFocus={fi} onBlur={fo} />
                        </div>
                    ))}

                    <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: '#94a3b8' }}>Password</label>
                        <div style={{ position: 'relative' }}>
                            <input type={showPassword ? 'text' : 'password'} required minLength={6} placeholder="At least 6 characters"
                                value={form.password} onChange={e => setForm({ ...form, password: e.target.value })}
                                style={{ ...baseInput, paddingRight: '48px' }} onFocus={fi} onBlur={fo} />
                            <button type="button" onClick={() => setShowPassword(v => !v)}
                                style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', background: 'none', border: 'none', cursor: 'pointer' }}>
                                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                            </button>
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-medium mb-2" style={{ color: '#94a3b8' }}>Currency</label>
                        <div style={{ position: 'relative' }}>
                            <select value={form.currency} onChange={e => setForm({ ...form, currency: e.target.value })}
                                style={{ ...baseInput, appearance: 'none', paddingRight: '40px', cursor: 'pointer' }}
                                onFocus={fi} onBlur={fo}>
                                {CURRENCIES.map(c => <option key={c.value} value={c.value} style={{ background: '#141824' }}>{c.label}</option>)}
                            </select>
                            <ChevronDown size={16} style={{ position: 'absolute', right: '14px', top: '50%', transform: 'translateY(-50%)', color: '#64748b', pointerEvents: 'none' }} />
                        </div>
                    </div>

                    <button type="submit" disabled={loading}
                        className="w-full inline-flex items-center justify-center gap-2 font-semibold py-3 rounded-xl disabled:opacity-60"
                        style={{ background: 'linear-gradient(135deg, #06b6d4, #3b82f6)', color: 'white', fontSize: '14px', boxShadow: '0 4px 20px rgba(6,182,212,0.3)' }}>
                        {loading ? <><Spinner size="sm" /> Creating account...</> : 'Create account'}
                    </button>
                </form>

                <p className="text-center mt-8 text-sm" style={{ color: '#64748b' }}>
                    Already have an account?{' '}
                    <Link to="/login" className="font-semibold" style={{ color: '#06b6d4' }}>Sign in</Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
