export default function MovieItem({ movie, onToggle, onDelete }) {
  return (
    <li className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 shadow-sm hover:shadow-md transition">
      <div className="min-w-0">
        <p className="font-semibold text-slate-900 dark:text-white truncate">
          {movie.title}
        </p>

        <div className="mt-1 flex items-center gap-2 flex-wrap">
          <span className="text-xs px-2 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200">
            {movie.genre}
          </span>

          <span
            className={
              "text-xs px-2 py-1 rounded-full border " +
              (movie.watched
                ? "bg-emerald-50 dark:bg-emerald-900/30 text-emerald-700 dark:text-emerald-200 border-emerald-200 dark:border-emerald-700"
                : "bg-amber-50 dark:bg-amber-900/30 text-amber-700 dark:text-amber-200 border-amber-200 dark:border-amber-700")
            }
          >
            {movie.watched ? "Watched" : "Unwatched"}
          </span>
        </div>
      </div>

      <div className="flex gap-2 shrink-0">
        <button
          onClick={() => onToggle(movie.id)} // ✅ Event: click
          className="px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold transition active:scale-[0.99]"
        >
          Toggle
        </button>

        <button
          onClick={() => onDelete(movie.id)} // ✅ Event: click
          className="px-3 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-sm font-semibold transition active:scale-[0.99]"
        >
          Delete
        </button>
      </div>
    </li>
  );
}