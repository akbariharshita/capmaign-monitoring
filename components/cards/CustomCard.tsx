import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CustomCardProps {
  title: string;
  subtitle?: string;
  value?: string | number;
  icon?: React.ElementType;
  color?: string;
}

export default function CustomCard({
  title,
  subtitle,
  value,
  icon: Icon,
  color,
}: CustomCardProps) {
  return (
    <Card className="mb-4">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <div>
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {title}
          </CardTitle>

          {subtitle && (
            <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>
          )}
        </div>

        {Icon && (
          <div
            className="p-2 rounded-lg flex items-center justify-center"
            style={{
              backgroundColor: `${color}20`,
            }}
          >
            <Icon className="h-5 w-5" style={{ color }} />
          </div>
        )}
      </CardHeader>

      <CardContent>
        {value && <div className="text-2xl font-bold">{value}</div>}
      </CardContent>
    </Card>
  );
}
