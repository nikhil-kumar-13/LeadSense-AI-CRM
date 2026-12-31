import PageHeader from "@/components/ui/PageHeader";

export default function CompaniesPage() {
  return (
    <div>
      <PageHeader
        title="Companies"
        description="Organize business accounts, industries, and team contacts."
      />
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <p className="text-sm text-slate-600">
          The Companies module will be built on Days 09–10.
        </p>
      </div>
    </div>
  );
}
