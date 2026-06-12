import { Code2, Database, Brain, Server } from "lucide-react";
import { prompts } from "@/data/prompts";
import PromptCard from "./PromtCard";

const iconMap = {
  code: <Code2 />,
  database: <Database />,
  brain: <Brain />,
  server: <Server />,
};

export default function PromptGrid({ onPromptSelect }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
      {prompts.map((item) => (
        <PromptCard
          key={item.title}
          {...item}
          icon={iconMap[item.icon]}
          onSelect={() => onPromptSelect(item.title)}
        />
      ))}
    </div>
  );
}
