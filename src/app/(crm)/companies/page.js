import PageHeader from "@/components/ui/PageHeader";

export default function CompaniesPage() {
  return (
    <div>
      <PageHeader
        title="Companies"
        description="Organize business accounts, industries, and team contacts."
      />
      <div className="glass-card rounded-xl p-8 text-center">
        <p className="text-sm text-slate-300">
          The Companies module will be built on Days 09–10.
        </p>
      </div>
    </div>
  );
}
