import { Sparkles } from "lucide-react";

import { Button } from "@/components/ui/button";
import ChatHomePage from "./view/chatHomePage";

function App() {
  return (
    <main className="  bg-gradient-to-br from-zinc-50 via-white to-zinc-200 px-6 py-16 text-zinc-950">
      <section className="   ">
        <div>
          <ChatHomePage />
        </div>
      </section>
    </main>
  );
}

export default App;
