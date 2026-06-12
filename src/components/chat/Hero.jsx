import { Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 rounded-full bg-amber-50 px-5 py-2 text-amber-700">
        <Sparkles size={16} />
        AI Powered Assistant
      </div>

      <h1 className="mt-8 text-4xl font-bold text-zinc-950 md:text-6xl">
        Ask anything and connect it to your <span className="text-amber-600">backend</span>
      </h1>

      <p className="mx-auto mt-6 max-w-3xl text-lg text-zinc-500 md:text-xl">
        Send prompts, display responses, and reuse the same Axios handler for
        chat, auth, and any CRUD endpoint in your app.
      </p>
    </div>
  );
}
