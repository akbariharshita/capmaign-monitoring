import BarChartCard from "../charts/BarChartCard";

interface CampaignStatusInsights {
  active_campaigns: number;
  paused_campaigns: number;
  completed_campaigns: number;
}

interface CampaignStatusChartProps {
  insights: CampaignStatusInsights;
}

const STATUS_COLORS = ["#4c1d95", "#8b5cf6", "#ddd6fe"];

export default function CampaignStatusChart({
  insights,
}: CampaignStatusChartProps) {
  const data = [
    { name: "Active", value: insights.active_campaigns },
    { name: "Paused", value: insights.paused_campaigns },
    { name: "Completed", value: insights.completed_campaigns },
  ];

  return (
    <BarChartCard
      title="Campaign Status Distribution"
      description="Overview of campaign statuses"
      data={data}
      labelKey="name"
      valueKey="value"
      colors={STATUS_COLORS}
      height={300}
    />
  );
}
