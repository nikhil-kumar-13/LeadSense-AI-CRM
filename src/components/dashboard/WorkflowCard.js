import { Mail, ArrowDown, GitBranch, Sparkles } from "lucide-react";

export default function WorkflowCard() {
  return (
    <div className="glass-card rounded-xl p-5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-base font-semibold text-white">
            Follow-up Automation
          </h2>
          <Sparkles className="w-4 h-4 text-purple-300" />
        </div>

        <div className="space-y-2.5 text-xs">
          <div className="flex items-center gap-2.5 rounded-lg bg-slate-950/65 border border-cyan-400/25 px-3 py-2.5">
            <Mail className="w-4 h-4 text-cyan-300 shrink-0" />
            <div>
              <p className="font-semibold text-white">Welcome Email</p>
              <p className="text-slate-400">Triggered on new lead</p>
            </div>
          </div>

          <div className="flex justify-center text-cyan-400/60">
            <ArrowDown className="w-4 h-4" />
          </div>

          <div className="flex items-center gap-2.5 rounded-lg bg-gradient-to-r from-purple-600/25 to-cyan-600/25 border border-purple-400/30 px-3 py-2.5">
            <Sparkles className="w-4 h-4 text-purple-300 shrink-0" />
            <div>
              <p className="font-semibold text-white">AI Follow-Up Message</p>
              <p className="text-slate-300">Personalized via Gemini API (Day 25)</p>
            </div>
          </div>

          <div className="flex justify-center text-purple-400/60">
            <GitBranch className="w-4 h-4" />
          </div>

          <div className="grid grid-cols-1 gap-2">
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-400/25 px-3 py-2">
              <p className="font-medium text-emerald-300">
                Link Clicked → Send Proposal
              </p>
            </div>
            <div className="rounded-lg bg-amber-500/10 border border-amber-400/25 px-3 py-2">
              <p className="font-medium text-amber-300">
                No Response → Schedule Reminder
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
