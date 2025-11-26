import {
  Eye,
  MousePointerClick,
  Target,
  DollarSign,
  TrendingUp,
  Percent,
} from "lucide-react";
import CustomCard from "../cards/CustomCard";

interface CampaignInsights {
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cpc: number;
  conversion_rate: number;
}

interface CampaignMetricsGridProps {
  insights: CampaignInsights;
}

const metrics = [
  {
    key: "impressions",
    title: "Impressions",
    icon: Eye,
    iconColor: "#1E90FF",
    description: "Total views",
    value: (i: CampaignInsights) => i.impressions.toLocaleString(),
  },
  {
    key: "clicks",
    title: "Clicks",
    icon: MousePointerClick,
    iconColor: "#00C853",
    description: (i: CampaignInsights) => `${i.ctr.toFixed(2)}% CTR`,
    value: (i: CampaignInsights) => i.clicks.toLocaleString(),
  },
  {
    key: "conversions",
    title: "Conversions",
    icon: Target,
    iconColor: "#9C27B0",
    description: (i: CampaignInsights) =>
      `${i.conversion_rate.toFixed(2)}% conv. rate`,
    value: (i: CampaignInsights) => i.conversions.toLocaleString(),
  },
  {
    key: "spend",
    title: "Spend",
    icon: DollarSign,
    iconColor: "#FF6D00",
    description: (i: CampaignInsights) => `$${i.cpc.toFixed(2)} CPC`,
    value: (i: CampaignInsights) => `$${i.spend.toLocaleString()}`,
  },
  {
    key: "ctr",
    title: "Click-Through Rate",
    icon: TrendingUp,
    iconColor: "#008000",
    description: "CTR performance",
    value: (i: CampaignInsights) => `${i.ctr.toFixed(2)}%`,
  },
  {
    key: "cpc",
    title: "Cost Per Click",
    icon: DollarSign,
    iconColor: "#FF9800",
    description: "Average CPC",
    value: (i: CampaignInsights) => `$${i.cpc.toFixed(2)}`,
  },
  {
    key: "conversion_rate",
    title: "Conversion Rate",
    icon: Percent,
    iconColor: "#8E24AA",
    description: "Conversion performance",
    value: (i: CampaignInsights) => `${i.conversion_rate.toFixed(2)}%`,
  },
];

export default function CampaignMetricsGrid({
  insights,
}: CampaignMetricsGridProps) {
  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
      {metrics.map((metric) => (
        <CustomCard
          key={metric.key}
          title={metric.title}
          subtitle={
            typeof metric.description === "function"
              ? metric.description(insights)
              : metric.description
          }
          value={metric.value(insights)}
          icon={metric.icon}
          color={metric.iconColor}
        />
      ))}
    </div>
  );
}
