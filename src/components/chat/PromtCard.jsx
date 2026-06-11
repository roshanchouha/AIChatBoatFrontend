import { ArrowRight } from "lucide-react";

export default function PromptCard({ title, description, icon }) {
  return (
    <div className="border rounded-3xl p-6 hover:shadow-lg transition-all cursor-pointer">
      <div className="w-14 h-14 rounded-xl bg-violet-50 flex items-center justify-center">
        {icon}
      </div>

      <h3 className="font-semibold mt-6 text-xl">{title}</h3>

      <p className="text-gray-500 mt-3">{description}</p>

      <div className="flex justify-end mt-6">
        <button className="border rounded-full p-2">
          <ArrowRight size={18} />
        </button>
      </div>
    </div>
  );
}
