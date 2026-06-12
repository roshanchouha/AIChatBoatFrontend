import { Globe, Send, Sparkles } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { setCurrentPrompt, submitPrompt } from "@/redux/slices/chatSlices";

export default function ChatInput() {
  const dispatch = useDispatch();
  const { currentPrompt, isLoading } = useSelector((state) => state.chat);

  const handleSubmit = () => {
    const prompt = currentPrompt.trim();

    if (!prompt || isLoading) {
      return;
    }

    dispatch(submitPrompt(prompt));
  };

  return (
    <div className="sticky bottom-0 mt-10">
      <div className="rounded-[2rem] border border-zinc-200 bg-white p-6 shadow-lg shadow-zinc-200/50">
        <textarea
          rows={3}
          value={currentPrompt}
          onChange={(event) => dispatch(setCurrentPrompt(event.target.value))}
          onKeyDown={(event) => {
            if (event.key === "Enter" && !event.shiftKey) {
              event.preventDefault();
              handleSubmit();
            }
          }}
          placeholder="Write your prompt here..."
          className="w-full resize-none bg-transparent text-base leading-7 outline-none placeholder:text-zinc-400"
        />

        <div className="flex items-center justify-between gap-4">
          <div className="flex gap-3">
            <button
              type="button"
              className="rounded-2xl border border-zinc-200 p-3 text-zinc-500"
            >
              <Globe size={18} />
            </button>

            <button
              type="button"
              className="rounded-2xl border border-zinc-200 p-3 text-zinc-500"
            >
              <Sparkles size={18} />
            </button>
          </div>

          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || !currentPrompt.trim()}
            className="rounded-full bg-amber-500 p-4 text-white transition hover:bg-amber-600 disabled:cursor-not-allowed disabled:bg-zinc-300"
          >
            <Send size={18} />
          </button>
        </div>
      </div>

      <p className="mt-4 text-center text-sm text-zinc-400">
        Press Enter to send. Use Shift+Enter for a new line.
      </p>
    </div>
  );
}
