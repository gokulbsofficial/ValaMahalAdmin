import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  changeType?: "up" | "down" | "neutral";
  icon: React.ReactNode;
  iconBg?: string;
  description?: string;
}

export function StatCard({
  title,
  value,
  change,
  changeType = "neutral",
  icon,
  iconBg = "bg-(--gold-muted) border border-(--gold)/20",
  description,
}: StatCardProps) {
  return (
    <div className="bg-(--card) rounded-xl border border-(--border) p-5 hover:border-(--gold)/30 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className={cn("w-10 h-10 rounded-lg flex items-center justify-center", iconBg)}>
          {icon}
        </div>
        {change && (
          <span
            className={cn(
              "text-xs font-semibold px-2 py-0.5 rounded-full",
              changeType === "up"
                ? "bg-emerald-500/15 text-emerald-400"
                : changeType === "down"
                ? "bg-red-500/15 text-red-400"
                : "bg-(--elevated) text-(--text-muted)"
            )}
          >
            {changeType === "up" ? "â†‘ " : changeType === "down" ? "â†“ " : ""}
            {change}
          </span>
        )}
      </div>
      <p className="text-2xl font-bold text-(--text) mb-1">{value}</p>
      <p className="text-sm text-(--text-secondary)">{title}</p>
      {description && (
        <p className="text-xs text-(--text-muted) mt-1">{description}</p>
      )}
    </div>
  );
}
