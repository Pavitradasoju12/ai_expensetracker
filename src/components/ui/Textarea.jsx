const Textarea = ({ label, error, className = '', ...props }) => {
    return (
        <div className="space-y-1.5">
            {label && <label className="block text-xs font-medium mb-1" style={{color:"#94a3b8"}} className="">{label}</label>}
            <textarea
                className={`w-full px-4 py-2.5 rounded-xl text-sm text-white focus:outline-none" style={{background:"#0f1117",border:"1px solid #2d3748"}} className=" ${className}`}
                {...props}
            />
            {error && <p className="text-xs" style={{color:"#f87171"}} className="">{error}</p>}
        </div>
    );
};

export default Textarea;
