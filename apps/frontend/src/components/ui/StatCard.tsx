import { ReactNode } from "react";
import { Card, CardContent } from "./Card";

interface StatCardProps {
  title: string;
  value: string | number;
  icon?: ReactNode;
  trend?: {
    value: number; // positive or negative percentage
    label: string;
  };
}

export function StatCard({ title, value, icon, trend }: StatCardProps) {
  return (
    <Card>
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          {icon && <div className="text-emerald-500 bg-emerald-50 p-2 rounded-lg">{icon}</div>}
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <h2 className="text-3xl font-bold text-slate-900">{value}</h2>
          {trend && (
            <span
              className={`text-sm font-medium ${trend.value >= 0 ? "text-emerald-600" : "text-rose-600"
                }`}
            >
              {trend.value >= 0 ? "+" : ""}
              {trend.value}% {trend.label}
            </span>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
