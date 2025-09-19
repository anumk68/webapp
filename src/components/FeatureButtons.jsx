import {
  Package,
  ScanLine,
  ListChecks,
  BookOpen,
  FileText,
  HelpCircle,
  Image as ImageIcon,
  Settings,
} from "lucide-react";

export default function FeatureButtons() {
  const buttons = [
    { label: "Get Supplies", color: "bg-white text-gray-800", icon: Package },
    { label: "Scan", color: "bg-purple-600 text-white", icon: ScanLine },
    { label: "Shortcuts", color: "bg-pink-500 text-white", icon: ListChecks },
    { label: "Printables", color: "bg-green-600 text-white", icon: BookOpen },
    { label: "Print Documents", color: "bg-blue-600 text-white", icon: FileText },
    { label: "Help & Support", color: "bg-yellow-500 text-white", icon: HelpCircle },
    { label: "Print Photos", color: "bg-[#0187a2] text-white", icon: ImageIcon },
    { label: "Printer Settings", color: "bg-gray-700 text-white", icon: Settings },
  ];

  return (
    <div className="flex justify-center mt-6">
      <section className="grid grid-cols-4 gap-4">
        {buttons.map((btn, i) => (
          <button
            key={i}
            className={`${btn.color} shadow-[50px_50px_100px_50px_rgba(0,_0,_0,_0.1)] cursor-pointer rounded-xl px-4 py-4 flex  items-center justify-center gap-2 hover:opacity-90`}
          >
            <btn.icon size={22} />
            <span className="font-medium text-center">{btn.label}</span>
          </button>
        ))}
      </section>
    </div>
  );
}
