export default function StatCard({
  label,
  value,
  trend,
  trendPositive = true,
  icon: Icon,
  accent = "cyan",
}) {
  const accentStyles = {
    cyan: "bg-cyan-500/15 text-cyan-300 border-cyan-400/25",
    purple: "bg-purple-500/15 text-purple-300 border-purple-400/25",
    emerald: "bg-emerald-500/15 text-emerald-300 border-emerald-400/25",
    amber: "bg-amber-500/15 text-amber-300 border-amber-400/25",
  };

  return (
    <div className="glass-card rounded-xl p-5 transition-colors">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
            {label}
          </p>
          <p className="text-2xl font-bold text-white mt-2">{value}</p>
        </div>
        {Icon && (
          <div
            className={`w-10 h-10 rounded-lg border flex items-center justify-center shrink-0 ${
              accentStyles[accent] || accentStyles.cyan
            }`}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
      {trend && (
        <p className="text-xs mt-3 text-slate-400">
          <span
            className={`font-semibold ${
              trendPositive ? "text-emerald-400" : "text-rose-400"
            }`}
          >
            {trend}
          </span>{" "}
          vs last month
        </p>
      )}
    </div>
  );
}
