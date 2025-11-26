import BarChartCard from "../charts/BarChartCard";

const PERFORMANCE_COLORS = ["#4c1d95", "#8b5cf6"];

// 1️⃣ Define insight type
export type PerformanceInsights = {
  ctr: number;
  conversion_rate: number;
};

// 2️⃣ Add prop type to the component
type PerformanceChartCardProps = {
  insights: PerformanceInsights;
};

export default function PerformanceChartCard({
  insights,
}: PerformanceChartCardProps) {
  const data = [
    { name: "CTR", value: insights.ctr },
    { name: "Conv. Rate", value: insights.conversion_rate },
  ];

  return (
    <BarChartCard
      title="Performance Overview"
      description="Key performance metrics"
      data={data}
      labelKey="name"
      valueKey="value"
      colors={PERFORMANCE_COLORS}
      height={200}
    />
  );
}
