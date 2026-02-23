"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  { href: "/", label: "Award Points" },
  { href: "/leaderboard", label: "Leaderboard" },
  { href: "/history", label: "History" },
];

export default function Nav() {
  const pathname = usePathname();
  return (
    <nav className="bg-indigo-700 text-white shadow-md">
      <div className="max-w-4xl mx-auto px-4 flex items-center gap-6 h-14">
        <span className="font-bold text-lg tracking-tight mr-4">Apollo Values Points</span>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={`text-sm font-medium hover:text-indigo-200 transition-colors ${
              pathname === l.href ? "underline underline-offset-4" : ""
            }`}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
