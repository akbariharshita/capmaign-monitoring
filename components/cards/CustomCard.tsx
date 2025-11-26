import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface CustomCardProps {
  title: string;
  subtitle?: string;
  value?: string | number;
  icon?: React.ElementType;
  children?: React.ReactNode;
}

export default function CustomCard({
  title,
  subtitle,
  value,
  icon: Icon,
  children,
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

        {Icon && <Icon className="h-4 w-4 text-muted-foreground" />}
      </CardHeader>

      <CardContent>
        {value && <div className="text-2xl font-bold">{value}</div>}
        {children}
      </CardContent>
    </Card>
  );
}
