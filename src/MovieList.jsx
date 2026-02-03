import MovieItem from "./MovieItem";

export default function MovieList({ movies, onToggle, onDelete }) {
  // ✅ Conditional Rendering Option A
  if (movies.length === 0) {
    return (
      <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur rounded-2xl shadow-lg p-6 border border-white/30 dark:border-slate-700 text-center text-slate-600 dark:text-slate-300 animate-fadeIn">
        No movies found. Add one!
      </div>
    );
  }

  return (
    <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur rounded-2xl shadow-lg p-6 border border-white/30 dark:border-slate-700">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
        Movies
      </h2>

      <ul className="space-y-3">
        {movies.map((movie) => (
          <MovieItem
            key={movie.id} // ✅ stable key (not index)
            movie={movie}
            onToggle={onToggle}
            onDelete={onDelete}
          />
        ))}
      </ul>
    </div>
  );
}