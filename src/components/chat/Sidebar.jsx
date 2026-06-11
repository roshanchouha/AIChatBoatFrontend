import {
  Plus,
  Home,
  Compass,
  Bookmark,
  MessageCircle,
  PenSquare,
} from "lucide-react";

const chats = [
  "Explain React Hooks",
  "Create a MERN Auth System",
  "How does RAG work?",
  "Optimize MongoDB Queries",
];

export default function Sidebar() {
  return (
    <aside className="w-[320px] border-r bg-white flex flex-col">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-bold text-3xl">AI Assistant</h1>
            <p className="text-gray-500">Powered by Gemini / OpenAI</p>
          </div>

          <PenSquare size={20} />
        </div>

        <button className="w-full mt-8 border rounded-xl py-3 flex justify-center items-center gap-2">
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="px-6 space-y-2">
        <button className="w-full flex items-center gap-3 bg-violet-50 text-violet-600 rounded-xl p-3">
          <Home size={18} />
          Home
        </button>

        <button className="w-full flex items-center gap-3 p-3">
          <Compass size={18} />
          Explore
        </button>

        <button className="w-full flex items-center gap-3 p-3">
          <Bookmark size={18} />
          Saved Prompts
        </button>
      </div>

      <div className="mt-8 px-6">
        <h3 className="font-semibold mb-4">Recent Chats</h3>

        <div className="space-y-4">
          {chats.map((chat) => (
            <div key={chat} className="flex gap-3 text-sm">
              <MessageCircle size={16} />
              {chat}
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
}
