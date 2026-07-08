import { Search, X } from "lucide-react";
import { useState, useMemo } from "react";

const SearchModal = ({ open, onClose, transactions = [] }) => {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    if (!query) return [];

    return transactions.filter((t) => {
      const text = `
        ${t.description || ""}
        ${t.category?.name || ""}
        ${t.amount || ""}
        ${t.type || ""}
      `.toLowerCase();

      return text.includes(query.toLowerCase());
    });
  }, [query, transactions]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-start justify-center pt-24">
      <div
        className="w-[650px] rounded-2xl overflow-hidden"
        style={{
          background: "#141824",
          border: "1px solid #1e2535",
        }}
      >
        {/* Header */}
        <div className="flex items-center px-5 py-4 border-b border-[#1e2535]">
          <Search size={18} className="text-slate-400 mr-3" />

          <input
            autoFocus
            placeholder="Search transactions..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="flex-1 bg-transparent outline-none text-white placeholder:text-slate-500"
          />

          <button onClick={onClose}>
            <X className="text-slate-400 hover:text-white" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[420px] overflow-y-auto">

          {!query && (
            <div className="p-10 text-center text-slate-500">
              Start typing to search...
            </div>
          )}

          {query && filtered.length === 0 && (
            <div className="p-10 text-center text-slate-500">
              No transactions found
            </div>
          )}

          {filtered.map((t) => (
            <div
              key={t.id}
              className="px-5 py-4 border-b border-[#1e2535] hover:bg-[#1e2535] transition"
            >
              <div className="flex justify-between">

                <div>
                  <h4 className="text-white font-medium">
                    {t.description}
                  </h4>

                  <p className="text-sm text-slate-400">
                    {t.category?.name}
                  </p>
                </div>

                <div
                  className={
                    t.type === "income"
                      ? "text-emerald-400"
                      : "text-rose-400"
                  }
                >
                  ₹{t.amount}
                </div>

              </div>
            </div>
          ))}

        </div>
      </div>
    </div>
  );
};

export default SearchModal;