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
      className="flex size-11 cursor-pointer items-center justify-center rounded-full text-xl transition-colors hover:bg-white/50 focus-visible:outline-2 focus-visible:outline-ink dark:hover:bg-white/10 dark:focus-visible:outline-cream"
    >
      <span aria-hidden className="dark:hidden">🌙</span>
      <span aria-hidden className="hidden dark:inline">☀️</span>
    </button>
  );
}
