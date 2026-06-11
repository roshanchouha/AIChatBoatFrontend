import { Code2, Database, Brain, Server } from "lucide-react";
import { prompts } from "@/data/prompts";
import PromptCard from "./PromtCard";

const iconMap = {
  code: <Code2 />,
  database: <Database />,
  brain: <Brain />,
  server: <Server />,
};

export default function PromptGrid() {
  return (
    <div className="grid grid-cols-4 gap-6 mt-14">
      {prompts.map((item) => (
        <PromptCard key={item.title} {...item} icon={iconMap[item.icon]} />
      ))}
    </div>
  );
}
