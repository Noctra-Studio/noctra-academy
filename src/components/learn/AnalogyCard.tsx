import { Lightbulb } from "lucide-react";

export default function AnalogyCard({
  analogy,
  accentColor,
}: {
  analogy: string;
  accentColor: string;
}) {
  return (
    <div className="relative overflow-hidden p-6 md:p-8 rounded-2xl bg-[#161b22] border border-white/5 shadow-xl my-10 group">
      {/* Accent border */}
      <div
        className="absolute left-0 top-0 bottom-0 w-1.5"
        style={{ backgroundColor: accentColor }}
      />

      <div className="relative z-10 flex gap-4">
        <div
          className="p-3 rounded-xl h-fit shadow-inner"
          style={{ backgroundColor: `${accentColor}10` }}>
          <Lightbulb size={24} style={{ color: accentColor }} />
        </div>

        <div className="space-y-2 flex-1">
          <span className="text-[10px] font-black uppercase tracking-widest text-gray-500 opacity-60">
            Analogy / En otras palabras
          </span>
          <p className="text-lg text-white font-medium italic opacity-90 group-hover:opacity-100 transition-opacity">
            "{analogy}"
          </p>
        </div>
      </div>

      {/* Subtle background glow */}
      <div
        className="absolute -right-20 -bottom-20 w-40 h-40 blur-[80px] rounded-full opacity-10"
        style={{ backgroundColor: accentColor }}
      />
    </div>
  );
}
