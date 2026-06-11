import Sidebar from "@/components/chat/Sidebar";
import Header from "@/components/chat/Header";

import HeroSection from "@/components/chat/Hero";
import ChatInput from "@/components/chat/CardInput";
import PromptGrid from "@/components/chat/PromtGrid";
export default function ChatHomePage() {
  return (
    <div className="h-screen bg-[#fafafa] flex">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header />

        <div className="max-w-6xl mx-auto px-10 py-10">
          <HeroSection />

          <PromptGrid />

          <ChatInput />
        </div>
      </main>
    </div>
  );
}
