import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Eye,
  MousePointerClick,
  Target,
  DollarSign,
  Activity,
  TrendingUp,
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
  const primaryStats = [
    {
      label: "Total Impressions",
      value: insights.total_impressions.toLocaleString(),
      subtitle: "Across all campaigns",
      icon: Eye,
    },
    {
      label: "Total Clicks",
      value: insights.total_clicks.toLocaleString(),
      subtitle: `${insights.avg_ctr.toFixed(2)}% avg CTR`,
      icon: MousePointerClick,
    },
    {
      label: "Total Conversions",
      value: insights.total_conversions.toLocaleString(),
      subtitle: `${insights.avg_conversion_rate.toFixed(2)}% conversion rate`,
      icon: Target,
    },
    {
      label: "Total Spend",
      value: `$${insights.total_spend.toLocaleString()}`,
      subtitle: `$${insights.avg_cpc.toFixed(2)} avg CPC`,
      icon: DollarSign,
    },
  ];

  const secondaryStats = [
    {
      label: "Total Campaigns",
      value: insights.total_campaigns,
      subtitle: `${insights.active_campaigns} active`,
      icon: Activity,
    },
    {
      label: "Active Campaigns",
      value: insights.active_campaigns,
      subtitle: `${(
        (insights.active_campaigns / insights.total_campaigns) *
        100
      ).toFixed(0)}% of total`,
      icon: TrendingUp,
    },
    {
      label: "Paused Campaigns",
      value: insights.paused_campaigns,
      subtitle: `${(
        (insights.paused_campaigns / insights.total_campaigns) *
        100
      ).toFixed(0)}% of total`,
      icon: Activity,
    },
    {
      label: "Completed",
      value: insights.completed_campaigns,
      subtitle: `${(
        (insights.completed_campaigns / insights.total_campaigns) *
        100
      ).toFixed(0)}% of total`,
      icon: Activity,
    },
  ];

  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {primaryStats.map((item, index) => (
          <CustomCard
            key={index}
            title={item.label}
            subtitle={item.subtitle}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {secondaryStats.map((item, index) => (
          <CustomCard
            key={index}
            title={item.label}
            subtitle={item.subtitle}
            value={item.value}
            icon={item.icon}
          />
        ))}
      </div>
    </>
  );
}
