export default function Summary({ total, watched, unwatched }) {
  return (
    <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur rounded-2xl shadow-lg p-6 border border-white/30 dark:border-slate-700">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
        Summary
      </h2>

      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl p-4 bg-slate-100 dark:bg-slate-800 text-center transition">
          <div className="text-2xl font-extrabold text-slate-900 dark:text-white">
            {total}
          </div>
          <div className="text-sm text-slate-600 dark:text-slate-300">Total</div>
        </div>

        <div className="rounded-2xl p-4 bg-emerald-100 dark:bg-emerald-900/30 text-center transition">
          <div className="text-2xl font-extrabold text-emerald-900 dark:text-emerald-200">
            {watched}
          </div>
          <div className="text-sm text-emerald-800 dark:text-emerald-200">Watched</div>
        </div>

        <div className="rounded-2xl p-4 bg-amber-100 dark:bg-amber-900/30 text-center transition">
          <div className="text-2xl font-extrabold text-amber-900 dark:text-amber-200">
            {unwatched}
          </div>
          <div className="text-sm text-amber-800 dark:text-amber-200">Unwatched</div>
        </div>
      </div>
    </div>
  );
}