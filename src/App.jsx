import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import ChatHomePage from "./view/chatHomePage";

function App() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-zinc-50 via-white to-zinc-200 px-6 py-16 text-zinc-950">
      <section className="mx-auto flex w-full max-w-5xl flex-col gap-10 rounded-[2rem] border border-zinc-200/70 bg-white/80 p-8 shadow-2xl shadow-zinc-300/30 backdrop-blur md:p-12">
        <div>
          <ChatHomePage />
        </div>
      </section>
    </main>
  );
}

export default App;
