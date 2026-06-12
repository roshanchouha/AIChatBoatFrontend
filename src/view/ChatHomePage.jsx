import { useDispatch } from "react-redux";
import Sidebar from "@/components/chat/Sidebar";
import Header from "@/components/chat/Header";
import HeroSection from "@/components/chat/Hero";
import ChatInput from "@/components/chat/CardInput";
import PromptGrid from "@/components/chat/PromtGrid";
import ChatMessages from "@/components/chat/ChatMessages";
import { setCurrentPrompt, submitPrompt } from "@/redux/slices/chatSlices";

export default function ChatHomePage() {
  const dispatch = useDispatch();

  const handlePromptSelect = (prompt) => {
    dispatch(setCurrentPrompt(prompt));
    dispatch(submitPrompt(prompt));
  };

  return (
    <div className="flex h-screen bg-[#f8f5ef]">
      <Sidebar />

      <main className="flex-1 overflow-auto">
        <Header />

        <div className="mx-auto flex min-h-[calc(100vh-96px)] max-w-6xl flex-col px-6 py-8 md:px-10">
          <HeroSection />

          <section className="mt-12">
            <PromptGrid onPromptSelect={handlePromptSelect} />
          </section>

          <section className="mt-12 flex-1">
            <ChatMessages />
          </section>

          <ChatInput />
        </div>
      </main>
    </div>
  );
}
