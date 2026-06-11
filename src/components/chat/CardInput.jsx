import { Plus, Globe, Sparkles, Send } from "lucide-react";

export default function ChatInput() {
  return (
    <div className="mt-10">
      <div className="border-2 border-violet-200 rounded-3xl p-6">
        <textarea
          rows={4}
          placeholder="Ask anything..."
          className="w-full outline-none resize-none"
        />

        <div className="flex justify-between items-center mt-5">
          <div className="flex gap-3">
            <button className="border rounded-xl p-3">
              <Plus size={18} />
            </button>

            <button className="border rounded-xl p-3">
              <Globe size={18} />
            </button>

            <button className="border rounded-xl p-3">
              <Sparkles size={18} />
            </button>
          </div>

          <button className="bg-violet-600 text-white p-4 rounded-full">
            <Send size={18} />
          </button>
        </div>
      </div>

      <p className="text-center text-gray-400 mt-4">
        AI can make mistakes. Verify important information.
      </p>
    </div>
  );
}
