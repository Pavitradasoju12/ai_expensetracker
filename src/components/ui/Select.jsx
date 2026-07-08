const Select = ({ label, error, className = "", children, ...props }) => {
  return (
    <div className="space-y-1.5">
      {label && (
        <label className="block text-xs font-medium mb-1 text-slate-300">
          {label}
        </label>
      )}

      <select
        {...props}
        className={`w-full px-3 py-2 rounded-lg border border-slate-700 bg-[#0f172a] text-white text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:border-transparent ${className}`}
      >
        {children}
      </select>

      {error && (
        <p className="text-xs text-red-400">
          {error}
        </p>
      )}
    </div>
  );
};

export default Select;