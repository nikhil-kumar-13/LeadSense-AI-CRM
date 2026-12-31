import PageHeader from "@/components/ui/PageHeader";

export default function TasksPage() {
  return (
    <div>
      <PageHeader
        title="Tasks & Follow-ups"
        description="Schedule reminders, track due dates, and log activity notes."
      />
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <p className="text-sm text-slate-600">
          The Tasks &amp; Activity Notes module will be built on Days 17–19.
        </p>
      </div>
    </div>
  );
}
