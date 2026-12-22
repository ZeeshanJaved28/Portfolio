import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

// Parent element par `group` class honi chahiye (Link ya Button par).
export function ViewAllLabel({
  label = "View all",
  className,
}: {
  label?: string;
  className?: string;
}) {
  return (
    <span className={cn("inline-flex items-center", className)}>
      <span className="text-sm font-medium">{label}</span>
      <ArrowRight className="ml-2 h-4 w-4 transition-transform duration-300 ease-out group-hover:translate-x-1.5 motion-reduce:transition-none" />
    </span>
  );
}