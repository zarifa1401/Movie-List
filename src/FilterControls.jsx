export default function FilterControls({ filter, setFilter }) {
  const options = ["All", "Watched", "Unwatched"];

  return (
    <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur rounded-2xl shadow-lg p-6 border border-white/30 dark:border-slate-700">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
        Filter
      </h2>

      <div className="flex gap-2 flex-wrap">
        {options.map((f) => (
          <button
            key={f}
            onClick={() => setFilter(f)} // ✅ Event: click
            className={
              "px-4 py-2 rounded-full border transition " +
              (filter === f
                ? "bg-indigo-600 text-white border-indigo-600 shadow"
                : "bg-white dark:bg-slate-950 text-slate-800 dark:text-slate-200 border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800")
            }
          >
            {f}
          </button>
        ))}
      </div>
    </div>
  );
}