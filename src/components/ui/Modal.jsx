import { useEffect } from 'react';
import { X } from 'lucide-react';

const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
};

const Modal = ({ open, onClose, title, children, size = 'md' }) => {
    useEffect(() => {
        const handleEsc = (e) => { if (e.key === 'Escape') onClose(); };
        if (open) {
            window.addEventListener('keydown', handleEsc);
            document.body.style.overflow = 'hidden';
        }
        return () => {
            window.removeEventListener('keydown', handleEsc);
            document.body.style.overflow = '';
        };
    }, [open, onClose]);

    if (!open) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <div className="absolute inset-0 backdrop-blur-sm" style={{ background: 'rgba(0,0,0,0.7)' }} onClick={onClose} />
            <div className={`relative w-full ${sizeClasses[size]} max-h-[90vh] flex flex-col rounded-2xl`}
                style={{ background: '#141824', border: '1px solid #2d3748', boxShadow: '0 25px 50px rgba(0,0,0,0.5)' }}>
                <div className="flex items-center justify-between p-5 shrink-0" style={{ borderBottom: '1px solid #1e2535' }}>
                    <h2 className="font-semibold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>{title}</h2>
                    <button onClick={onClose}
                        className="p-1.5 rounded-lg transition"
                        style={{ color: '#64748b' }}
                        onMouseEnter={e => { e.currentTarget.style.background = '#1e2535'; e.currentTarget.style.color = '#e2e8f0'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = '#64748b'; }}>
                        <X size={18} />
                    </button>
                </div>
                <div className="p-5 overflow-y-auto">{children}</div>
            </div>
        </div>
    );
};

export default Modal;
