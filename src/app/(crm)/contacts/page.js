import PageHeader from "@/components/ui/PageHeader";

export default function ContactsPage() {
  return (
    <div>
      <PageHeader
        title="Contacts"
        description="Manage customer contact details and link them to companies."
      />
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <p className="text-sm text-slate-600">
          The Contacts module will be built on Days 11–12.
        </p>
      </div>
    </div>
  );
}
