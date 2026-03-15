import { Star } from "lucide-react";

interface TestimonialCardProps {
  name: string;
  location: string;
  text: string;
  rating?: number;
}

export function TestimonialCard({
  name,
  location,
  text,
  rating = 5,
}: TestimonialCardProps) {
  return (
    <div className="bg-white border border-[#e2e8f0] p-7 flex flex-col gap-4 transition-all duration-200 hover:border-[#1e3a8a]/40 hover:shadow-[0_4px_20px_rgba(30,58,138,0.07)]">
      <div className="flex gap-0.5">
        {Array.from({ length: rating }).map((_, i) => (
          <Star
            key={i}
            className="w-4 h-4 fill-[#1e3a8a] text-[#1e3a8a]"
          />
        ))}
      </div>
      <p className="text-sm leading-relaxed text-[#334155] italic">
        &ldquo;{text}&rdquo;
      </p>
      <div className="pt-3 border-t border-[#e2e8f0]">
        <p className="text-sm font-bold text-[#0f172a]">{name}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{location}</p>
      </div>
    </div>
  );
}
