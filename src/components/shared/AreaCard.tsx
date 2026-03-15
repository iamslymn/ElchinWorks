import { MapPin } from "lucide-react";

interface AreaCardProps {
  name: string;
}

export function AreaCard({ name }: AreaCardProps) {
  return (
    <div className="flex items-center gap-2.5 bg-white border border-[#e2e8f0] px-4 py-3 transition-all duration-200 hover:border-[#1e3a8a]/60 hover:bg-[#f0f4ff]">
      <MapPin className="w-4 h-4 flex-shrink-0" style={{ color: "var(--brand-blue)" }} strokeWidth={1.75} />
      <span className="text-sm font-semibold text-[#0f172a]">{name}</span>
    </div>
  );
}
