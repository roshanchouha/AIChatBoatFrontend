import { useSelector } from "react-redux";

export default function ChatMessages() {
  const { messages, isLoading } = useSelector((state) => state.chat);

  return (
    <div className="space-y-4">
      {messages.map((message) => (
        <article
          key={message.id}
          className={`max-w-3xl rounded-3xl px-5 py-4 shadow-sm ${
            message.role === "user"
              ? "ml-auto bg-zinc-950 text-white"
              : message.isError
                ? "bg-red-50 text-red-700"
                : "bg-white text-zinc-900"
          }`}
        >
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] opacity-60">
            {message.role === "user" ? "You" : "Assistant"}
          </p>
          <p className="whitespace-pre-wrap leading-7">{message.content}</p>
          {message.source === "fallback" ? (
            <p className="mt-3 text-xs opacity-60">
              Local fallback reply. Connect your backend for real AI output.
            </p>
          ) : null}
        </article>
      ))}

      {isLoading ? (
        <div className="max-w-xl rounded-3xl bg-white px-5 py-4 text-zinc-500 shadow-sm">
          Thinking...
        </div>
      ) : null}
    </div>
  );
}
