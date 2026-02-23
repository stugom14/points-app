"use client";
import { useEffect, useState } from "react";
import { APOLLO_VALUES } from "@/lib/values";

type Member = { id: number; name: string };

export default function AwardPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [form, setForm] = useState<{
    member_id: string;
    value: string;
    awarded_by: string;
    note: string;
    points: string;
  }>({
    member_id: "",
    value: APOLLO_VALUES[0],
    awarded_by: "",
    note: "",
    points: "1",
  });
  const [newMember, setNewMember] = useState("");
  const [status, setStatus] = useState<{ ok: boolean; msg: string } | null>(null);
  const [addStatus, setAddStatus] = useState<{ ok: boolean; msg: string } | null>(null);

  async function loadMembers() {
    const res = await fetch("/api/members");
    setMembers(await res.json());
  }

  useEffect(() => {
    loadMembers();
  }, []);

  async function handleAward(e: React.FormEvent) {
    e.preventDefault();
    setStatus(null);
    const res = await fetch("/api/award", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        member_id: Number(form.member_id),
        value: form.value,
        awarded_by: form.awarded_by,
        note: form.note,
        points: Number(form.points),
      }),
    });
    if (res.ok) {
      setStatus({ ok: true, msg: "Points awarded successfully!" });
      setForm((f) => ({ ...f, note: "" }));
    } else {
      const data = await res.json();
      setStatus({ ok: false, msg: data.error ?? "Something went wrong" });
    }
  }

  async function handleAddMember(e: React.FormEvent) {
    e.preventDefault();
    setAddStatus(null);
    const res = await fetch("/api/members", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name: newMember }),
    });
    if (res.ok) {
      setAddStatus({ ok: true, msg: `${newMember} added!` });
      setNewMember("");
      loadMembers();
    } else {
      const data = await res.json();
      setAddStatus({ ok: false, msg: data.error ?? "Something went wrong" });
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2">
      {/* Award Points */}
      <section className="bg-white rounded-2xl shadow p-6">
        <h1 className="text-2xl font-bold text-indigo-700 mb-1">Award Points</h1>
        <p className="text-sm text-gray-500 mb-5">
          Recognise a teammate for living an Apollo value.
        </p>

        {status && (
          <div
            className={`mb-4 rounded-lg px-4 py-3 text-sm font-medium ${
              status.ok
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {status.msg}
          </div>
        )}

        <form onSubmit={handleAward} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Team member</label>
            <select
              required
              value={form.member_id}
              onChange={(e) => setForm((f) => ({ ...f, member_id: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">Select a member…</option>
              {members.map((m) => (
                <option key={m.id} value={m.id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Apollo value</label>
            <select
              value={form.value}
              onChange={(e) => setForm((f) => ({ ...f, value: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {APOLLO_VALUES.map((v) => (
                <option key={v} value={v}>
                  {v}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Points <span className="text-gray-400">(1–10)</span>
            </label>
            <input
              type="number"
              min={1}
              max={10}
              required
              value={form.points}
              onChange={(e) => setForm((f) => ({ ...f, points: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Awarded by</label>
            <input
              type="text"
              required
              placeholder="Your name"
              value={form.awarded_by}
              onChange={(e) => setForm((f) => ({ ...f, awarded_by: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Note <span className="text-gray-400">(optional)</span>
            </label>
            <textarea
              rows={2}
              placeholder="What did they do?"
              value={form.note}
              onChange={(e) => setForm((f) => ({ ...f, note: e.target.value }))}
              className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 rounded-lg transition-colors"
          >
            Award Points
          </button>
        </form>
      </section>

      {/* Add Member */}
      <section className="bg-white rounded-2xl shadow p-6 h-fit">
        <h2 className="text-lg font-bold text-gray-800 mb-1">Add Team Member</h2>
        <p className="text-sm text-gray-500 mb-4">
          Register someone before awarding their first points.
        </p>

        {addStatus && (
          <div
            className={`mb-3 rounded-lg px-4 py-2 text-sm font-medium ${
              addStatus.ok
                ? "bg-green-50 text-green-700 border border-green-200"
                : "bg-red-50 text-red-700 border border-red-200"
            }`}
          >
            {addStatus.msg}
          </div>
        )}

        <form onSubmit={handleAddMember} className="flex gap-2">
          <input
            type="text"
            required
            placeholder="Full name"
            value={newMember}
            onChange={(e) => setNewMember(e.target.value)}
            className="flex-1 border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />
          <button
            type="submit"
            className="bg-gray-800 hover:bg-gray-900 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors"
          >
            Add
          </button>
        </form>

        {members.length > 0 && (
          <ul className="mt-4 divide-y text-sm text-gray-700">
            {members.map((m) => (
              <li key={m.id} className="py-1.5">
                {m.name}
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
