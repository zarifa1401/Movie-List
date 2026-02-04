import { useState } from "react";
import AddMovieForm from "./AddMovieForm";
import FilterControls from "./FilterControls";
import MovieList from "./MovieList";
import Summary from "./Summary";
import ThemeToggle from "./ThemeToggle";

function makeId() {
  return crypto.randomUUID
    ? crypto.randomUUID()
    : String(Date.now() + Math.random());
}

export default function App() {
  const [movies, setMovies] = useState([]);
  const [filter, setFilter] = useState("All"); // All | Watched | Unwatched
  const [darkMode, setDarkMode] = useState(false);

  const totalMovies = movies.length;
  const watchedCount = movies.filter((m) => m.watched).length;
  const unwatchedCount = movies.filter((m) => !m.watched).length;

  const filteredMovies = movies.filter((movie) => {
    if (filter === "Watched") return movie.watched;
    if (filter === "Unwatched") return !movie.watched;
    return true;
  });

  function addMovie(title, genre) {
    setMovies((prev) => [
      { id: makeId(), title, genre, watched: false },
      ...prev,
    ]);
  }

  function toggleWatched(id) {
    setMovies((prev) =>
      prev.map((m) => (m.id === id ? { ...m, watched: !m.watched } : m))
    );
  }

  function deleteMovie(id) {
    setMovies((prev) => prev.filter((m) => m.id !== id));
  }

  return (
    // Tailwind dark mode using a wrapper class
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-950 dark:to-slate-900 p-6 transition-colors">
        <div className="max-w-3xl mx-auto space-y-6">
          {/* Header Card */}
          <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur rounded-2xl shadow-xl p-6 border border-white/30 dark:border-slate-700">
            <div className="flex items-center justify-between gap-4 flex-wrap">
              <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                  🎬 Movie Watchlist
                </h1>
                <p className="text-slate-600 dark:text-slate-300">
                  Add movies, track watched status, filter, and manage your list.
                </p>
              </div>

              <ThemeToggle darkMode={darkMode} setDarkMode={setDarkMode} />
            </div>
          </div>

          {/* Main Grid */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              <AddMovieForm onAdd={addMovie} />
              <Summary total={totalMovies} watched={watchedCount} unwatched={unwatchedCount} />
            </div>

            <div className="space-y-6">
              <FilterControls filter={filter} setFilter={setFilter} />
              <MovieList movies={filteredMovies} onToggle={toggleWatched} onDelete={deleteMovie} />
            </div>
          </div>

          {/* ✅ Conditional Rendering Option B */}
          {totalMovies > 0 && watchedCount === totalMovies && (
            <div className="text-center bg-emerald-50 dark:bg-emerald-900/30 border border-emerald-200 dark:border-emerald-700 rounded-2xl p-4 text-emerald-800 dark:text-emerald-200 font-semibold animate-fadeIn">
              ✅ You watched everything!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
