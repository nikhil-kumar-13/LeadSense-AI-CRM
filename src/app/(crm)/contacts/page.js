import PageHeader from "@/components/ui/PageHeader";

export default function ContactsPage() {
  return (
    <div>
      <PageHeader
        title="Contacts"
        description="Manage customer contact details and link them to companies."
      />
      <div className="glass-card rounded-xl p-8 text-center">
        <p className="text-sm text-slate-300">
          The Contacts module will be built on Days 11–12.
        </p>
      </div>
    </div>
  );
}
