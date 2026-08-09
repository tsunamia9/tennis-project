"use client";

import { useState } from "react";

type Player = {
  name?: string;
  country?: string;
  flag?: string;
  ranking?: number;
  titles?: number;
  [key: string]: unknown;
};

export default function Home() {
  const [query, setQuery] = useState("");
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function searchPlayer() {
    if (!query.trim()) return;

    setLoading(true);
    setError("");

    try {
      const response = await fetch(
        `/api/player?name=${encodeURIComponent(query.trim())}`,
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Tennis API request failed.",
        );
      }

      setPlayers((current) => [data, ...current]);
      setQuery("");
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong.",
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#050706] text-white">
      {/* Background */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_85%_35%,rgba(163,230,53,0.18),transparent_38%),linear-gradient(110deg,#050706_0%,#07100a_45%,#102414_100%)]" />

      <div className="pointer-events-none absolute right-[-180px] top-[-120px] h-[600px] w-[600px] rounded-full bg-lime-400/[0.08] blur-[140px]" />

      <div className="pointer-events-none absolute bottom-[-250px] left-[-180px] h-[500px] w-[500px] rounded-full bg-emerald-500/[0.04] blur-[140px]" />

      <div className="relative z-10">
        {/* Navigation */}
        <nav className="border-b border-white/10 bg-black/10 backdrop-blur-xl">
          <div className="mx-auto flex h-20 max-w-5xl items-center justify-between px-6">
            <a
              href="/"
              className="text-xl font-semibold tracking-tight"
            >
              Tennis<span className="text-lime-400">.</span>
            </a>

            <span className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-2 text-xs text-zinc-400">
              ATP / WTA
            </span>
          </div>
        </nav>

        {/* Hero */}
        <section className="px-6 pb-20 pt-24">
          <div className="mx-auto max-w-5xl">
            <div className="mx-auto max-w-3xl text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-lime-400/20 bg-lime-400/[0.06] px-4 py-2">
                <span className="h-2 w-2 rounded-full bg-lime-400 shadow-[0_0_12px_rgba(163,230,53,0.8)]" />

                <span className="text-xs font-medium uppercase tracking-[0.25em] text-lime-400">
                  Tennis Analytics
                </span>
              </div>

              <h1 className="mt-7 text-5xl font-semibold tracking-[-0.04em] md:text-7xl">
                Player Search
              </h1>

              <p className="mx-auto mt-6 max-w-xl text-base leading-7 text-zinc-400 md:text-lg">
                Search professional tennis players and explore
                their profile information.
              </p>

              {/* Search */}
              <div className="mx-auto mt-10 flex max-w-2xl gap-3">
                <input
                  value={query}
                  onChange={(event) =>
                    setQuery(event.target.value)
                  }
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      searchPlayer();
                    }
                  }}
                  placeholder="Search player..."
                  className="min-w-0 flex-1 rounded-xl border border-white/10 bg-black/20 px-5 py-4 text-sm text-white outline-none backdrop-blur-xl transition placeholder:text-zinc-600 focus:border-lime-400/60 focus:bg-black/30"
                />

                <button
                  onClick={searchPlayer}
                  disabled={loading}
                  className="rounded-xl bg-lime-400 px-6 py-4 text-sm font-semibold text-black shadow-[0_0_25px_rgba(163,230,53,0.12)] transition hover:bg-lime-300 hover:shadow-[0_0_35px_rgba(163,230,53,0.2)] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {loading ? "Searching..." : "Search"}
                </button>
              </div>

              {error && (
                <div className="mx-auto mt-5 max-w-2xl rounded-xl border border-red-400/20 bg-red-400/[0.05] px-5 py-4 text-left text-sm text-red-300">
                  {error}
                </div>
              )}
            </div>

            {/* Search results */}
            <div className="mx-auto mt-14 max-w-2xl">
              {players.length === 0 ? (
                <div className="rounded-3xl border border-white/10 bg-black/15 p-8 text-center backdrop-blur-xl">
                  <p className="text-sm text-zinc-500">
                    Search for a professional tennis player to
                    view their profile.
                  </p>
                </div>
              ) : (
                <div className="space-y-4">
                  {players.map((player, index) => (
                    <div
                      key={`${player.name ?? "player"}-${index}`}
                      className="rounded-3xl border border-white/10 bg-black/20 p-8 shadow-2xl backdrop-blur-xl"
                    >
                      <div className="flex items-start justify-between gap-6">
                        <div>
                          <p className="text-3xl font-semibold tracking-tight">
                            {player.name ?? "Unknown player"}
                          </p>

                          <p className="mt-2 text-zinc-400">
                            {player.flag ?? "🌍"}{" "}
                            {player.country ?? "Unknown country"}
                          </p>
                        </div>

                        <div className="rounded-full border border-lime-400/20 bg-lime-400/[0.08] px-4 py-2 text-xs font-medium text-lime-400">
                          ATP / WTA
                        </div>
                      </div>

                      <div className="mt-8 grid gap-4 sm:grid-cols-2">
                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                            Ranking
                          </p>

                          <p className="mt-3 text-4xl font-semibold">
                            {player.ranking
                              ? `#${player.ranking}`
                              : "—"}
                          </p>
                        </div>

                        <div className="rounded-2xl border border-white/10 bg-white/[0.025] p-5">
                          <p className="text-xs uppercase tracking-[0.18em] text-zinc-500">
                            Grand Slam titles
                          </p>

                          <p className="mt-3 text-4xl font-semibold">
                            {player.titles ?? "—"}
                          </p>
                        </div>
                      </div>

                      <div className="mt-6 border-t border-white/10 pt-5">
                        <p className="text-xs text-zinc-600">
                          Live data · Tennis API
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* API status */}
            <div className="mx-auto mt-8 max-w-2xl rounded-2xl border border-amber-400/15 bg-amber-400/[0.035] p-5 backdrop-blur-xl">
              <div className="flex items-start gap-3">
                <span className="mt-1 h-2 w-2 shrink-0 rounded-full bg-amber-400" />

                <div>
                  <p className="text-sm font-medium text-amber-300">
                    Live API
                  </p>

                  <p className="mt-1 text-sm leading-6 text-zinc-500">
                    Player profiles are loaded directly from the
                    Tennis API.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/10 bg-black/10">
          <div className="mx-auto flex max-w-5xl flex-col gap-2 px-6 py-8 text-center text-xs text-zinc-600 sm:flex-row sm:items-center sm:justify-between sm:text-left">
            <span>Tennis Analytics</span>

            <span>
              Next.js · TypeScript · RapidAPI
            </span>
          </div>
        </footer>
      </div>
    </main>
  );
}