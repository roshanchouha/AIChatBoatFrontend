import { ArrowRight } from "lucide-react";

export default function PromptCard({ title, description, icon, onSelect }) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className="rounded-3xl border border-zinc-200 bg-white p-6 text-left transition-all hover:-translate-y-0.5 hover:shadow-lg"
    >
      <div className="flex items-start justify-between gap-4">
        <div className="flex-1">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-amber-50 text-amber-700">
            {icon}
          </div>

          <h3 className="mt-6 text-xl font-semibold">{title}</h3>
          <p className="mt-3 text-sm leading-6 text-zinc-500">{description}</p>
        </div>

        <span className="rounded-full border border-zinc-200 p-2 text-zinc-500">
          <ArrowRight size={18} />
        </span>
      </div>
    </button>
  );
}
