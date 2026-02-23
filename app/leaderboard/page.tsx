"use client";
import { useEffect, useState } from "react";
import { APOLLO_VALUES } from "@/lib/values";

type LeaderboardEntry = {
  id: number;
  name: string;
  total_points: number;
  breakdown: Record<string, number>;
};

const VALUE_COLOURS: Record<string, string> = {
  "Stronger Together": "bg-indigo-100 text-indigo-700",
  "Pioneering Solutions": "bg-amber-100 text-amber-700",
  "Aligned to Purpose": "bg-purple-100 text-purple-700",
  "Considerate Two-Way, Honest Feedback": "bg-teal-100 text-teal-700",
  "Empowered Decision Making": "bg-green-100 text-green-700",
  "Delivery Focus": "bg-rose-100 text-rose-700",
};

function colourFor(value: string) {
  return VALUE_COLOURS[value] ?? "bg-gray-100 text-gray-700";
}

export default function LeaderboardPage() {
  const [entries, setEntries] = useState<LeaderboardEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/leaderboard")
      .then((r) => r.json())
      .then((data) => {
        setEntries(data);
        setLoading(false);
      });
  }, []);

  if (loading) return <p className="text-gray-500">Loading…</p>;
  if (!entries.length)
    return (
      <p className="text-gray-500">
        No points awarded yet. Head to{" "}
        <a href="/" className="text-indigo-600 underline">
          Award Points
        </a>{" "}
        to get started.
      </p>
    );

  return (
    <div>
      <h1 className="text-2xl font-bold text-indigo-700 mb-6">Leaderboard</h1>
      <div className="space-y-4">
        {entries.map((entry, idx) => (
          <div key={entry.id} className="bg-white rounded-2xl shadow px-6 py-4 flex items-center gap-4">
            <span
              className={`text-2xl font-black w-10 text-center ${
                idx === 0 ? "text-yellow-500" : idx === 1 ? "text-gray-400" : idx === 2 ? "text-amber-600" : "text-gray-300"
              }`}
            >
              {idx + 1}
            </span>
            <div className="flex-1">
              <p className="font-semibold text-gray-900">{entry.name}</p>
              <div className="flex flex-wrap gap-1.5 mt-1">
                {APOLLO_VALUES.map((v) =>
                  entry.breakdown[v] ? (
                    <span
                      key={v}
                      className={`text-xs font-medium px-2 py-0.5 rounded-full ${colourFor(v)}`}
                    >
                      {v}: {entry.breakdown[v]}
                    </span>
                  ) : null
                )}
              </div>
            </div>
            <span className="text-3xl font-black text-indigo-600">{entry.total_points}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
