import { Sparkles } from "lucide-react";

export default function HeroSection() {
  return (
    <div className="text-center">
      <div className="inline-flex items-center gap-2 bg-violet-50 text-violet-600 px-5 py-2 rounded-full">
        <Sparkles size={16} />
        AI Powered Assistant
      </div>

      <h1 className="mt-8 text-6xl font-bold">
        How can I <span className="text-violet-600">help</span> you today?
      </h1>

      <p className="mt-6 text-gray-500 text-xl max-w-3xl mx-auto">
        Ask coding questions, generate content, build applications, debug
        errors, or learn AI and MERN development.
      </p>
    </div>
  );
}
