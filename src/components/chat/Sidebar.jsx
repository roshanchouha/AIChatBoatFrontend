import {
  Plus,
  Home,
  Compass,
  Bookmark,
  MessageCircle,
  PenSquare,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { startNewChat } from "@/redux/slices/chatSlices";

export default function Sidebar() {
  const dispatch = useDispatch();
  const recentChats = useSelector((state) => state.chat.recentChats);

  return (
    <aside className="hidden w-[320px] border-r border-zinc-200 bg-white/80 backdrop-blur lg:flex lg:flex-col">
      <div className="p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">AI Assistant</h1>
            <p className="text-zinc-500">Chat UI with reusable backend API layer</p>
          </div>

          <PenSquare size={20} className="text-zinc-500" />
        </div>

        <button
          type="button"
          onClick={() => dispatch(startNewChat())}
          className="mt-8 flex w-full items-center justify-center gap-2 rounded-2xl border border-zinc-200 py-3 font-medium"
        >
          <Plus size={18} />
          New Chat
        </button>
      </div>

      <div className="space-y-2 px-6">
        <button type="button" className="flex w-full items-center gap-3 rounded-2xl bg-amber-50 p-3 text-amber-700">
          <Home size={18} />
          Home
        </button>

        <button type="button" className="flex w-full items-center gap-3 p-3 text-zinc-600">
          <Compass size={18} />
          Explore
        </button>

        <button type="button" className="flex w-full items-center gap-3 p-3 text-zinc-600">
          <Bookmark size={18} />
          Saved Prompts
        </button>
      </div>

      <div className="mt-8 flex-1 px-6 pb-6">
        <h3 className="mb-4 font-semibold">Recent Chats</h3>

        <div className="space-y-4">
          {recentChats.length ? (
            recentChats.map((chat) => (
              <div key={chat} className="flex gap-3 text-sm text-zinc-600">
                <MessageCircle size={16} />
                <span className="line-clamp-2">{chat}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-zinc-400">Your recent prompts will appear here.</p>
          )}
        </div>
      </div>
    </aside>
  );
}
