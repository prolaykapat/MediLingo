import { Card, CardContent } from "@/components/ui/card";
import { ReactNode } from "react";

interface StatsCardProps {
  icon: ReactNode;
  value: string | number;
  label: string;
  sublabel: string;
  bgColor?: string;
  "data-testid"?: string;
}

export default function StatsCard({
  icon,
  value,
  label,
  sublabel,
  bgColor = "bg-gray-50",
  "data-testid": testId
}: StatsCardProps) {
  return (
    <Card className="card-shadow" data-testid={testId}>
      <CardContent className="p-4">
        <div className="flex items-center justify-between mb-2">
          <div className={`w-10 h-10 ${bgColor} rounded-lg flex items-center justify-center`}>
            {icon}
          </div>
          <span className="text-2xl font-bold text-text-primary" data-testid="stat-value">
            {value}
          </span>
        </div>
        <h3 className="font-medium text-text-primary" data-testid="stat-label">
          {label}
        </h3>
        <p className="text-sm text-text-secondary" data-testid="stat-sublabel">
          {sublabel}
        </p>
      </CardContent>
    </Card>
  );
}
