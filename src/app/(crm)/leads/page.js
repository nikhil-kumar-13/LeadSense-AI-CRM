import PageHeader from "@/components/ui/PageHeader";

export default function LeadsPage() {
  return (
    <div>
      <PageHeader
        title="Leads"
        description="Track potential customers, sources, budgets, and AI conversion scores."
      />
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <p className="text-sm text-slate-600">
          The Leads module will be built on Days 13–14, with AI lead scoring on Days 22–24.
        </p>
      </div>
    </div>
  );
}
