"use client";

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  try {
    localStorage.setItem("theme", next);
  } catch {
    // 저장이 막힌 브라우저에서는 이번 방문에만 적용된다.
  }
}

export default function ThemeToggle() {
  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label="밝은 화면과 어두운 화면 전환"
      className="flex size-11 cursor-pointer items-center justify-center rounded-full text-xl hover:bg-emerald-900/10 focus-visible:outline-2 focus-visible:outline-emerald-600 dark:hover:bg-emerald-100/10"
    >
      <span aria-hidden className="dark:hidden">🌙</span>
      <span aria-hidden className="hidden dark:inline">☀️</span>
    </button>
  );
}
