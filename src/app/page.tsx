"use client";

import { useState, type FormEvent } from "react";

export default function Home() {
  const [query, setQuery] = useState("");
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!query.trim()) return;
    // TODO: wire up to /api/lookup once Google Places + Anthropic keys are in
    setSubmitted(true);
  }

  return (
    <main className="flex min-h-dvh flex-col items-center justify-center px-6 py-16">
      <div className="w-full max-w-2xl flex flex-col gap-12">
        <header className="flex flex-col gap-5">
          <div className="text-xs font-medium tracking-[0.2em] uppercase text-zinc-500">
            OH Sweet · ohwaiter.ai
          </div>
          <h1 className="text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.05]">
            Chain-level tech.
            <br />
            Indie price.
            <br />
            <span className="text-zinc-500">Built to pay for itself.</span>
          </h1>
          <p className="text-lg text-zinc-600 dark:text-zinc-400 max-w-xl leading-relaxed">
            AI website, AI chatbot, loyalty program, and an in-house ad screen — for $300/month. Designed so the screen covers your bill.
          </p>
        </header>

        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 w-full"
          aria-label="Look up your venue"
        >
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Your bar or restaurant — e.g. The Crooked Barrel, Austin TX"
            className="flex-1 h-14 px-5 rounded-2xl border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-950 text-base focus:outline-none focus:ring-2 focus:ring-zinc-900 dark:focus:ring-zinc-200 placeholder:text-zinc-400 dark:placeholder:text-zinc-600"
            autoFocus
          />
          <button
            type="submit"
            disabled={!query.trim()}
            className="h-14 px-8 rounded-2xl bg-foreground text-background font-medium text-base hover:opacity-90 disabled:opacity-40 disabled:cursor-not-allowed transition-opacity whitespace-nowrap"
          >
            See your stack →
          </button>
        </form>

        {submitted && (
          <div className="text-sm text-zinc-500 dark:text-zinc-400 border-l-2 border-zinc-300 dark:border-zinc-700 pl-4 py-1">
            Got it — the live preview is being wired up. You&apos;re early.
          </div>
        )}

        <footer className="flex items-center justify-between text-xs text-zinc-500 pt-8 border-t border-zinc-200 dark:border-zinc-800">
          <span>© OH Sweet Hospitality</span>
          <a
            href="https://ohsweet-hospitality.com"
            className="hover:text-foreground transition-colors"
            target="_blank"
            rel="noopener noreferrer"
          >
            ohsweet-hospitality.com →
          </a>
        </footer>
      </div>
    </main>
  );
}
