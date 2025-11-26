import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

function ChartCard({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <Card className="rounded-2xl border shadow-sm p-6">
      <CardHeader className="p-0 mb-4">
        <CardTitle className="text-xl font-semibold">{title}</CardTitle>
      </CardHeader>
      <CardContent className="p-0">{children}</CardContent>
    </Card>
  );
}

export default ChartCard;
