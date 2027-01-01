"use client";

import { Menu, Search, Bell } from "lucide-react";

export default function TopNavbar({ onMenuClick }) {
  return (
    <header className="h-16 bg-slate-950/60 backdrop-blur-xl border-b border-cyan-500/15 px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-20">
      {/* Left: mobile menu button + search bar */}
      <div className="flex items-center gap-3 flex-1 max-w-md">
        <button
          type="button"
          onClick={onMenuClick}
          className="p-2 rounded-lg text-slate-300 hover:bg-slate-800/70 hover:text-cyan-300 lg:hidden"
          aria-label="Open menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="relative flex-1 hidden sm:block">
          <Search className="w-4 h-4 text-cyan-400/70 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search contacts, leads, deals..."
            className="w-full pl-9 pr-3 py-2 text-sm bg-slate-900/70 border border-cyan-500/20 rounded-lg text-slate-100 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-cyan-400/30 focus:border-cyan-400"
          />
        </div>
      </div>

      {/* Right: notifications + user badge */}
      <div className="flex items-center gap-3">
        <button
          type="button"
          className="relative p-2 rounded-lg text-slate-300 hover:bg-slate-800/70 hover:text-cyan-300"
          aria-label="Notifications"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
        </button>

        <div className="h-8 w-px bg-slate-700/80" />

        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-600 to-cyan-500 text-white text-xs font-semibold flex items-center justify-center shadow-md shadow-purple-500/20">
            LS
          </div>
          <div className="hidden md:block leading-tight">
            <p className="text-sm font-medium text-slate-100">Workspace User</p>
            <p className="text-xs text-slate-400">Auth added on Day 08</p>
          </div>
        </div>
      </div>
    </header>
  );
}
