import Link from "next/link";
import { ArrowRight } from "lucide-react";

const scoreColors = {
  high: "bg-emerald-500/20 text-emerald-300 border-emerald-400/30",
  medium: "bg-amber-500/20 text-amber-300 border-amber-400/30",
  standard: "bg-cyan-500/20 text-cyan-300 border-cyan-400/30",
};

export default function MiniPipelineCard({ columns }) {
  return (
    <div className="glass-card rounded-xl p-5 h-full">
      <div className="flex items-center justify-between gap-3 mb-4">
        <div>
          <h2 className="text-base font-semibold text-white">
            AI-Powered Deal Pipeline
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Preview of Kanban stages (interactive board on Day 16)
          </p>
        </div>
        <Link
          href="/deals"
          className="inline-flex items-center gap-1 text-xs font-medium text-cyan-300 hover:text-cyan-200"
        >
          View Board <ArrowRight className="w-3.5 h-3.5" />
        </Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-3">
        {columns.map((col) => (
          <div
            key={col.stage}
            className="rounded-lg bg-slate-950/55 border border-slate-700/60 p-3 flex flex-col gap-2.5"
          >
            <div className="flex items-center justify-between pb-2 border-b border-slate-800">
              <span className="text-xs font-semibold text-slate-200">
                {col.stage}
              </span>
              <span className="text-[11px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                {col.items.length}
              </span>
            </div>

            {col.items.map((item) => {
              const badgeClass =
                item.score >= 80
                  ? scoreColors.high
                  : item.score >= 70
                  ? scoreColors.medium
                  : scoreColors.standard;

              return (
                <div
                  key={item.company}
                  className="rounded-lg bg-slate-900/90 border border-slate-700/60 p-3 hover:border-cyan-400/35 transition-colors"
                >
                  <p className="text-sm font-semibold text-white">
                    {item.company}
                  </p>
                  <p className="text-xs text-slate-400 mt-0.5">{item.note}</p>
                  <div className="mt-2.5 flex items-center justify-between">
                    <span
                      className={`text-[11px] font-semibold px-2 py-0.5 rounded border ${badgeClass}`}
                    >
                      Score: {item.score}
                    </span>
                    <span className="text-[11px] text-slate-400">
                      {item.value}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
