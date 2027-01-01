import Link from "next/link";
import {
  Users,
  UserPlus,
  DollarSign,
  TrendingUp,
  Info,
  Plus,
} from "lucide-react";
import PageHeader from "@/components/ui/PageHeader";
import StatCard from "@/components/dashboard/StatCard";
import LeadScoreGauge from "@/components/dashboard/LeadScoreGauge";
import MiniPipelineCard from "@/components/dashboard/MiniPipelineCard";
import WorkflowCard from "@/components/dashboard/WorkflowCard";
import {
  ConversionTrendChart,
  OutreachPerformanceChart,
} from "@/components/dashboard/DashboardCharts";

// Sample UI layout data (replaced with live MongoDB stats on Day 20–21 & real AI on Days 22–27)
const kpiStats = [
  {
    label: "Total Contacts",
    value: "248",
    trend: "+12.4%",
    trendPositive: true,
    icon: Users,
    accent: "cyan",
  },
  {
    label: "Active Leads",
    value: "64",
    trend: "+8.1%",
    trendPositive: true,
    icon: UserPlus,
    accent: "purple",
  },
  {
    label: "Pipeline Value",
    value: "$42,800",
    trend: "+15.3%",
    trendPositive: true,
    icon: DollarSign,
    accent: "emerald",
  },
  {
    label: "Conversion Rate",
    value: "28.4%",
    trend: "+2.6%",
    trendPositive: true,
    icon: TrendingUp,
    accent: "amber",
  },
];

const pipelineColumns = [
  {
    stage: "New Leads",
    items: [
      { company: "Acme Corp", note: "Demo Requested", score: 82, value: "$8.4k" },
      { company: "Tech Innovate", note: "High Interest", score: 78, value: "$5.2k" },
    ],
  },
  {
    stage: "Contacted",
    items: [
      { company: "Global Solutions", note: "Follow-Up Call", score: 65, value: "$6.8k" },
    ],
  },
  {
    stage: "Proposal Sent",
    items: [
      { company: "Bright Enterprises", note: "Awaiting Approval", score: 74, value: "$12.0k" },
    ],
  },
  {
    stage: "Closed Won",
    items: [
      { company: "GreenTech Ltd", note: "Signed Annual Plan", score: 91, value: "$10.4k" },
    ],
  },
];

const scoreFactors = [
  { label: "Website Visits", value: "High", dotColor: "bg-emerald-400" },
  { label: "Email Engagement", value: "Medium", dotColor: "bg-amber-400" },
  { label: "Industry Fit", value: "Strong", dotColor: "bg-cyan-400" },
];

const conversionData = [
  { month: "Aug", rate: 16 },
  { month: "Sep", rate: 19 },
  { month: "Oct", rate: 22 },
  { month: "Nov", rate: 25 },
  { month: "Dec", rate: 28 },
];

const outreachData = [
  { week: "W1", opens: 48, clicks: 22, replies: 10 },
  { week: "W2", opens: 62, clicks: 31, replies: 15 },
  { week: "W3", opens: 55, clicks: 29, replies: 18 },
  { week: "W4", opens: 74, clicks: 41, replies: 24 },
];

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Command center for contacts, leads, deal pipeline, and AI sales insights."
        action={
          <Link
            href="/leads"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-purple-600 to-cyan-600 text-white text-sm font-medium hover:from-purple-500 hover:to-cyan-500 transition-all shadow-lg shadow-cyan-500/20"
          >
            <Plus className="w-4 h-4" />
            Manage Leads
          </Link>
        }
      />

      {/* Clear notice that Day 03 uses sample layout data */}
      <div className="flex items-center gap-2.5 px-4 py-2.5 rounded-lg bg-cyan-500/10 border border-cyan-400/25 text-xs text-cyan-200">
        <Info className="w-4 h-4 shrink-0 text-cyan-400" />
        <span>
          <strong>Sample Layout Data:</strong> Metrics and charts below preview
          the Day 03 UI. Live MongoDB data connects on Days 20–21, and real
          Python Flask AI connects on Days 22–27.
        </span>
      </div>

      {/* KPI Stat Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpiStats.map((stat) => (
          <StatCard key={stat.label} {...stat} />
        ))}
      </section>

      {/* Main Row: Pipeline Preview (left) + Lead Scoring Gauge (right) */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <MiniPipelineCard columns={pipelineColumns} />
        </div>
        <div>
          <LeadScoreGauge score={88} factors={scoreFactors} />
        </div>
      </section>

      {/* Analytics Row: Conversion Chart + Outreach Chart + Follow-up Flow */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <ConversionTrendChart data={conversionData} />
        <OutreachPerformanceChart data={outreachData} />
        <WorkflowCard />
      </section>
    </div>
  );
}
