"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building2,
  UserPlus,
  Kanban,
  CheckSquare,
  Sparkles,
  X,
} from "lucide-react";

const navItems = [
  { label: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { label: "Contacts", href: "/contacts", icon: Users },
  { label: "Companies", href: "/companies", icon: Building2 },
  { label: "Leads", href: "/leads", icon: UserPlus },
  { label: "Deal Pipeline", href: "/deals", icon: Kanban },
  { label: "Tasks", href: "/tasks", icon: CheckSquare },
  { label: "AI Insights", href: "/ai-insights", icon: Sparkles },
];

export default function Sidebar({ isOpen, onClose }) {
  const pathname = usePathname();

  return (
    <>
      {/* Mobile dark backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 z-30 bg-slate-900/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}

      {/* Sidebar drawer */}
      <aside
        className={`fixed top-0 left-0 z-40 h-screen w-64 bg-slate-950/80 backdrop-blur-xl text-slate-100 flex flex-col border-r border-cyan-500/15 transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:z-auto ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        {/* Brand header */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-slate-800/80">
          <Link
            href="/dashboard"
            className="flex items-center gap-2.5 font-bold text-lg tracking-tight"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-purple-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-purple-500/20">
              <Sparkles className="w-4 h-4 text-white" />
            </span>
            <span>
              Lead<span className="text-cyan-400">Sense</span>
            </span>
          </Link>

          <button
            type="button"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 lg:hidden"
            aria-label="Close sidebar"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation links */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-sm font-medium transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-purple-600/90 to-cyan-600/90 text-white shadow-md shadow-cyan-500/15 border border-cyan-400/25"
                    : "text-slate-300 hover:bg-slate-800/70 hover:text-cyan-300 border border-transparent"
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Bottom info card */}
        <div className="p-4 border-t border-slate-800">
          <div className="rounded-lg bg-slate-800/80 p-3">
            <p className="text-xs font-semibold text-indigo-300">
              AI-Powered CRM
            </p>
            <p className="text-xs text-slate-400 mt-0.5">
              Lead scoring, follow-ups &amp; sentiment analysis
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
