import { type LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  tasks?: string[];
  variant?: "default" | "detailed";
  className?: string;
}

export function ServiceCard({
  icon: Icon,
  title,
  description,
  tasks,
  variant = "default",
  className,
}: ServiceCardProps) {
  return (
    <div
      className={cn(
        "group bg-white border border-[#e2e8f0] p-6 transition-all duration-200",
        "hover:border-[#1e3a8a]/50 hover:shadow-[0_4px_20px_rgba(30,58,138,0.08)]",
        className
      )}
    >
      <div
        className="w-10 h-10 flex items-center justify-center mb-4 transition-colors duration-200"
        style={{ backgroundColor: "rgba(30,58,138,0.07)" }}
      >
        <Icon
          className="w-5 h-5 transition-colors duration-200"
          style={{ color: "var(--brand-blue)" }}
          strokeWidth={1.75}
        />
      </div>
      <h3 className="text-base font-bold text-[#0f172a] mb-2 leading-snug tracking-tight">
        {title}
      </h3>
      <p className="text-sm text-muted-foreground leading-relaxed">
        {description}
      </p>
      {variant === "detailed" && tasks && tasks.length > 0 && (
        <ul className="mt-4 space-y-1.5 border-t border-[#e2e8f0] pt-4">
          {tasks.map((task) => (
            <li key={task} className="flex items-start gap-2 text-sm text-muted-foreground">
              <span
                className="mt-2 w-1.5 h-1.5 flex-shrink-0"
                style={{ backgroundColor: "var(--brand-blue)" }}
              />
              {task}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
