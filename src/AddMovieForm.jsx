import { useState } from "react";

const GENRES = ["Action", "Drama", "Comedy", "Sci-Fi", "Horror", "Romance"];

export default function AddMovieForm({ onAdd }) {
  // ✅ Week 2 State for form values
  const [title, setTitle] = useState("");
  const [genre, setGenre] = useState(GENRES[0]);

  // ✅ Event: submit
  function handleSubmit(e) {
    e.preventDefault();
    const trimmed = title.trim();
    if (!trimmed) return;

    onAdd(trimmed, genre);
    setTitle("");
    setGenre(GENRES[0]);
  }

  return (
    <div className="bg-white/80 dark:bg-slate-900/70 backdrop-blur rounded-2xl shadow-lg p-6 border border-white/30 dark:border-slate-700">
      <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-4">
        Add Movie
      </h2>

      <form onSubmit={handleSubmit} className="space-y-3">
        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Title
          </label>
          <input
            className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400 transition"
            type="text"
            placeholder="e.g., Inception"
            value={title}
            onChange={(e) => setTitle(e.target.value)} // ✅ Event: onChange
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-700 dark:text-slate-200">
            Genre
          </label>
          <select
            className="mt-1 w-full rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-950 text-slate-900 dark:text-white p-3"
            value={genre}
            onChange={(e) => setGenre(e.target.value)} // ✅ Event: onChange
          >
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white py-3 font-semibold shadow-md hover:shadow-lg transition active:scale-[0.99]"
        >
          ➕ Add Movie
        </button>
      </form>
    </div>
  );
}