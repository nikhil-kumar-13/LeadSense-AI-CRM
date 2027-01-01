export default function LeadScoreGauge({ score = 88, factors = [] }) {
  // Clamp score safely between 0 and 100
  const safeScore = Math.max(0, Math.min(100, score));
  // Semicircle arc length for radius 80 is PI * r ≈ 251.3
  const radius = 80;
  const circumference = Math.PI * radius;
  const progressLength = (safeScore / 100) * circumference;

  return (
    <div className="glass-card rounded-xl p-5 h-full flex flex-col">
      <div className="flex items-center justify-between mb-3">
        <h2 className="text-base font-semibold text-white">Lead Scoring</h2>
        <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-400/25">
          AI Preview
        </span>
      </div>

      {/* Semicircular SVG Gauge */}
      <div className="flex flex-col items-center justify-center my-2">
        <div className="relative w-52 h-28">
          <svg viewBox="0 0 200 110" className="w-full h-full overflow-visible">
            <defs>
              <linearGradient
                id="leadGaugeGrad"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="#22d3ee" />
                <stop offset="50%" stopColor="#a855f7" />
                <stop offset="100%" stopColor="#34d399" />
              </linearGradient>
            </defs>

            {/* Background track arc */}
            <path
              d="M 20 98 A 80 80 0 0 1 180 98"
              fill="none"
              stroke="rgba(148, 163, 184, 0.2)"
              strokeWidth="16"
              strokeLinecap="round"
            />

            {/* Active progress arc */}
            <path
              d="M 20 98 A 80 80 0 0 1 180 98"
              fill="none"
              stroke="url(#leadGaugeGrad)"
              strokeWidth="16"
              strokeLinecap="round"
              strokeDasharray={`${progressLength} ${circumference}`}
            />
          </svg>

          {/* Center Score Text */}
          <div className="absolute inset-x-0 bottom-0 text-center">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">
              Lead Score
            </p>
            <p className="text-4xl font-bold text-white leading-none mt-1">
              {safeScore}
            </p>
          </div>
        </div>
      </div>

      {/* Key Factors Breakdown */}
      <div className="mt-5 pt-4 border-t border-slate-700/60 flex-1">
        <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
          Factors
        </p>
        <ul className="space-y-2.5">
          {factors.map((factor) => (
            <li
              key={factor.label}
              className="flex items-center justify-between text-sm"
            >
              <span className="flex items-center gap-2 text-slate-300">
                <span
                  className={`w-2.5 h-2.5 rounded-full ${factor.dotColor}`}
                />
                {factor.label}
              </span>
              <span className="text-xs font-semibold text-white">
                {factor.value}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
