import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Eye,
  MousePointerClick,
  Target,
  DollarSign,
  Activity,
  TrendingUp,
  Layers,
  Rocket,
  PauseCircle,
  CheckCircle2,
} from "lucide-react";

import CustomCard from "../cards/CustomCard";

interface StatsGridProps {
  insights: {
    total_impressions: number;
    total_clicks: number;
    avg_ctr: number;
    total_conversions: number;
    avg_conversion_rate: number;
    total_spend: number;
    avg_cpc: number;
    total_campaigns: number;
    active_campaigns: number;
    paused_campaigns: number;
    completed_campaigns: number;
  };
}

export default function StatsGrid({ insights }: StatsGridProps) {
  const stats = [
    {
      label: "Total Impressions",
      value: insights.total_impressions.toLocaleString(),
      subtitle: "Across all campaigns",
      icon: Eye,
      iconColor: "#1E90FF",
    },
    {
      label: "Total Clicks",
      value: insights.total_clicks.toLocaleString(),
      subtitle: `${insights.avg_ctr.toFixed(2)}% avg CTR`,
      icon: MousePointerClick,
      iconColor: "#00C853",
    },
    {
      label: "Total Conversions",
      value: insights.total_conversions.toLocaleString(),
      subtitle: `${insights.avg_conversion_rate.toFixed(2)}% conversion rate`,
      icon: Target,
      iconColor: "#9C27B0",
    },
    {
      label: "Total Spend",
      value: `$${insights.total_spend.toLocaleString()}`,
      subtitle: `$${insights.avg_cpc.toFixed(2)} avg CPC`,
      icon: DollarSign,
      iconColor: "#FF6D00",
    },
    {
      label: "Total Campaigns",
      value: insights.total_campaigns,
      subtitle: `${insights.active_campaigns} active`,
      icon: Layers,
      iconColor: "#546E7A",
    },
    {
      label: "Active Campaigns",
      value: insights.active_campaigns,
      subtitle: `${(
        (insights.active_campaigns / insights.total_campaigns) *
        100
      ).toFixed(0)}% of total`,
      icon: Rocket,
      iconColor: "#008000",
    },
    {
      label: "Paused Campaigns",
      value: insights.paused_campaigns,
      subtitle: `${(
        (insights.paused_campaigns / insights.total_campaigns) *
        100
      ).toFixed(0)}% of total`,
      icon: PauseCircle,
      iconColor: "#FBC02D",
    },
    {
      label: "Completed",
      value: insights.completed_campaigns,
      subtitle: `${(
        (insights.completed_campaigns / insights.total_campaigns) *
        100
      ).toFixed(0)}% of total`,
      icon: CheckCircle2,
      iconColor: "#8E24AA",
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      {stats.map((item, index) => (
        <CustomCard
          key={index}
          title={item.label}
          subtitle={item.subtitle}
          value={item.value}
          icon={item.icon}
          color={item.iconColor}
        />
      ))}
    </div>
  );
}
