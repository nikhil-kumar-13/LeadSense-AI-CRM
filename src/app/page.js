import Link from "next/link";
import { Sparkles, Database, Layers, ShieldCheck } from "lucide-react";

const highlights = [
  {
    icon: Layers,
    title: "Next.js App Router",
    description: "Unified React frontend, Route Handlers, and Server Actions in JavaScript.",
  },
  {
    icon: Database,
    title: "MongoDB & Mongoose",
    description: "Structured collections for users, contacts, companies, leads, deals, and tasks.",
  },
  {
    icon: ShieldCheck,
    title: "Secure Role Access",
    description: "Authentication with Admin and Sales Representative permissions.",
  },
  {
    icon: Sparkles,
    title: "Python AI Microservice",
    description: "Flask service for Random Forest lead scoring, sentiment, and Gemini follow-ups.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col justify-center px-6 py-16 bg-gradient-to-b from-slate-50 to-slate-100">
      <div className="max-w-4xl mx-auto w-full space-y-10">
        {/* Header Badge & Title */}
        <div className="text-center space-y-4">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-100 text-indigo-700">
            <Sparkles className="w-3.5 h-3.5" />
            Day 01 Complete — Next.js Setup Ready
          </span>

          <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-slate-900">
            LeadSense <span className="text-indigo-600">AI-Powered CRM</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto">
            A modern CRM for small businesses to manage contacts, companies,
            leads, deals, follow-up tasks, and AI-driven sales insights.
          </p>
        </div>

        {/* Architecture Highlight Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {highlights.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="bg-white border border-slate-200 rounded-xl p-5 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="w-10 h-10 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5" />
                </div>
                <h2 className="font-semibold text-slate-900">{item.title}</h2>
                <p className="text-sm text-slate-600 mt-1">{item.description}</p>
              </div>
            );
          })}
        </div>

        {/* Footer Action */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href="/"
            className="px-6 py-2.5 rounded-lg bg-indigo-600 text-white text-sm font-medium hover:bg-indigo-700 transition-colors"
          >
            Dashboard Coming on Day 03
          </Link>
          <span className="text-xs text-slate-500">
            Built with Next.js App Router • JavaScript • Tailwind CSS
          </span>
        </div>
      </div>
    </main>
  );
}
