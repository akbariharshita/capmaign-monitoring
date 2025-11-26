import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";

export function MetricCard({
  title,
  value,
  subtitle,
  icon,
}: {
  title: string;
  value: string;
  subtitle?: string;
  icon: React.ReactNode;
}) {
  return (
    <Card className="rounded-2xl border bg-white shadow-sm hover:shadow-md transition-all duration-200">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div className="p-2 rounded-lg bg-gray-100">{icon}</div>
        <CardTitle className="text-sm font-medium text-gray-500">
          {title}
        </CardTitle>
      </CardHeader>

      <CardContent>
        <div className="text-2xl font-bold text-gray-900">{value}</div>
        {subtitle && <p className="mt-1 text-sm text-gray-500">{subtitle}</p>}
      </CardContent>
    </Card>
  );
}
