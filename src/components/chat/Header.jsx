import { Sun, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="flex items-center justify-between gap-4 p-6">
      <div>
        <p className="text-sm font-medium uppercase tracking-[0.18em] text-zinc-400">
          AI Chat
        </p>
        <h2 className="text-2xl font-semibold text-zinc-950">
          Prompt input is now connected to your API handler
        </h2>
      </div>

      <div className="flex items-center gap-4">
        <button
          type="button"
          className="flex items-center gap-2 rounded-2xl border border-zinc-200 bg-white px-5 py-3"
        >
          <Sparkles size={16} />
          Default Chat Model
        </button>

        <button
          type="button"
          className="rounded-2xl border border-zinc-200 bg-white p-3"
        >
          <Sun size={18} />
        </button>
      </div>
    </header>
  );
}
