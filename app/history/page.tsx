"use client";
import { useEffect, useState } from "react";
import { APOLLO_VALUES } from "@/lib/values";

type Award = {
  id: number;
  member_name: string;
  value: string;
  points: number;
  awarded_by: string;
  note: string | null;
  awarded_at: string;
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

export default function HistoryPage() {
  const [awards, setAwards] = useState<Award[]>([]);
  const [filterValue, setFilterValue] = useState("");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const params = new URLSearchParams({ limit: "100" });
    if (filterValue) params.set("value", filterValue);
    fetch(`/api/history?${params}`)
      .then((r) => r.json())
      .then((data) => {
        setAwards(data);
        setLoading(false);
      });
  }, [filterValue]);

  return (
    <div>
      <div className="flex items-center justify-between mb-6 flex-wrap gap-3">
        <h1 className="text-2xl font-bold text-indigo-700">Award History</h1>
        <select
          value={filterValue}
          onChange={(e) => {
            setLoading(true);
            setFilterValue(e.target.value);
          }}
          className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">All values</option>
          {APOLLO_VALUES.map((v) => (
            <option key={v} value={v}>
              {v}
            </option>
          ))}
        </select>
      </div>

      {loading && <p className="text-gray-500">Loading…</p>}

      {!loading && awards.length === 0 && (
        <p className="text-gray-500">No awards found.</p>
      )}

      {!loading && awards.length > 0 && (
        <div className="space-y-3">
          {awards.map((a) => (
            <div key={a.id} className="bg-white rounded-2xl shadow px-5 py-4">
              <div className="flex items-start justify-between gap-2 flex-wrap">
                <div>
                  <span className="font-semibold text-gray-900">{a.member_name}</span>
                  <span className="mx-2 text-gray-400">·</span>
                  <span
                    className={`text-xs font-medium px-2 py-0.5 rounded-full ${colourFor(a.value)}`}
                  >
                    {a.value}
                  </span>
                </div>
                <div className="flex items-center gap-3 text-sm text-gray-500">
                  <span className="font-bold text-indigo-600 text-base">+{a.points}</span>
                  <span>{new Date(a.awarded_at).toLocaleDateString()}</span>
                </div>
              </div>
              {a.note && <p className="mt-1.5 text-sm text-gray-600 italic">"{a.note}"</p>}
              <p className="mt-1 text-xs text-gray-400">Awarded by {a.awarded_by}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
