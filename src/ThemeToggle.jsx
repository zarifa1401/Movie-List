export default function ThemeToggle({ darkMode, setDarkMode }) {
  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white hover:scale-[1.02] active:scale-[0.98] transition"
      aria-label="Toggle dark mode"
    >
      {darkMode ? "🌙 Dark" : "☀️ Light"}
    </button>
  );
}