import PageHeader from "@/components/ui/PageHeader";

export default function DealsPage() {
  return (
    <div>
      <PageHeader
        title="Deal Pipeline"
        description="Move opportunities through New, Contacted, Proposal, Won, and Lost stages."
      />
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <p className="text-sm text-slate-600">
          The Kanban Deal Pipeline will be built on Days 15–16.
        </p>
      </div>
    </div>
  );
}
