import { type LucideIcon } from "lucide-react";

interface StatCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export function StatCard({ icon: Icon, title, description }: StatCardProps) {
  return (
    <div className="flex flex-col items-center text-center p-6">
      <div
        className="w-12 h-12 flex items-center justify-center mb-4"
        style={{ backgroundColor: "rgba(30,58,138,0.08)" }}
      >
        <Icon className="w-5 h-5" style={{ color: "var(--brand-blue)" }} strokeWidth={1.75} />
      </div>
      <h3 className="text-sm font-bold text-[#0f172a] mb-1.5 tracking-tight">{title}</h3>
      <p className="text-sm text-muted-foreground leading-relaxed">{description}</p>
    </div>
  );
}
