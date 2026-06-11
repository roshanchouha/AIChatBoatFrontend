import { Sun, Sparkles } from "lucide-react";

export default function Header() {
  return (
    <header className="flex justify-end items-center gap-4 p-6">
      <button className="border rounded-xl px-5 py-3 flex items-center gap-2">
        <Sparkles size={16} />
        Gemini 1.5 Flash
      </button>

      <button className="border p-3 rounded-xl">
        <Sun size={18} />
      </button>
    </header>
  );
}
