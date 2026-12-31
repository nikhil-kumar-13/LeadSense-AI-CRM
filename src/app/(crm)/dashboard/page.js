import PageHeader from "@/components/ui/PageHeader";

export default function DashboardPage() {
  return (
    <div>
      <PageHeader
        title="Dashboard"
        description="Overview of your CRM performance, leads, deals, and revenue."
      />

      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <h2 className="text-lg font-semibold text-slate-900">
          CRM Shell Ready
        </h2>
        <p className="text-sm text-slate-600 mt-1 max-w-md mx-auto">
          Navigation, responsive sidebar, top navbar, and page header are set
          up. On Day 03 we will build the Dashboard UI cards and quick-action
          panels here.
        </p>
      </div>
    </div>
  );
}
