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

const mainMetrics = [
  {
    key: "impressions",
    title: "Impressions",
    icon: Eye,
    description: "Total views",
    value: (i: CampaignInsights) => i.impressions.toLocaleString(),
  },
  {
    key: "clicks",
    title: "Clicks",
    icon: MousePointerClick,
    description: (i: CampaignInsights) => `${i.ctr.toFixed(2)}% CTR`,
    value: (i: CampaignInsights) => i.clicks.toLocaleString(),
  },
  {
    key: "conversions",
    title: "Conversions",
    icon: Target,
    description: (i: CampaignInsights) =>
      `${i.conversion_rate.toFixed(2)}% conv. rate`,
    value: (i: CampaignInsights) => i.conversions.toLocaleString(),
  },
  {
    key: "spend",
    title: "Spend",
    icon: DollarSign,
    description: (i: CampaignInsights) => `$${i.cpc.toFixed(2)} CPC`,
    value: (i: CampaignInsights) => `$${i.spend.toLocaleString()}`,
  },
];

const extraMetrics = [
  {
    title: "Click-Through Rate",
    icon: TrendingUp,
    value: (i: CampaignInsights) => `${i.ctr.toFixed(2)}%`,
    description: "CTR performance",
  },
  {
    title: "Cost Per Click",
    icon: DollarSign,
    value: (i: CampaignInsights) => `$${i.cpc.toFixed(2)}`,
    description: "Average CPC",
  },
  {
    title: "Conversion Rate",
    icon: Percent,
    value: (i: CampaignInsights) => `${i.conversion_rate.toFixed(2)}%`,
    description: "Conversion performance",
  },
];

export default function CampaignMetricsGrid({
  insights,
}: CampaignMetricsGridProps) {
  return (
    <>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4 mb-8">
        {mainMetrics.map((metric) => (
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
          />
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-3 mb-8">
        {extraMetrics.map((metric, idx) => (
          <CustomCard
            key={idx}
            title={metric.title}
            subtitle={metric.description}
            value={metric.value(insights)}
            icon={metric.icon}
          />
        ))}
      </div>
    </>
  );
}
