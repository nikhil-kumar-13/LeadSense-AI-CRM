import PageHeader from "@/components/ui/PageHeader";

export default function AiInsightsPage() {
  return (
    <div>
      <PageHeader
        title="AI Insights"
        description="Generate follow-up messages, sentiment analysis, and smart sales suggestions."
      />
      <div className="bg-white border border-dashed border-slate-300 rounded-xl p-8 text-center">
        <p className="text-sm text-slate-600">
          AI features (Python Flask + Scikit-learn + Gemini API) will be built on Days 22–27.
        </p>
      </div>
    </div>
  );
}
