import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface Campaign {
  id: string;
  name: string;
  brand_id: string;
  status: "active" | "paused" | "completed";
  budget: number;
  daily_budget: number;
  platforms: string[];
  created_at: string;
}

interface CampaignInfoCardProps {
  campaign: Campaign;
}

const capitalize = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

export default function CampaignInfoCard({ campaign }: CampaignInfoCardProps) {
  const infoItems = [
    {
      label: "Brand ID",
      value: campaign.brand_id,
    },
    {
      label: "Total Budget",
      value: `$${campaign.budget.toLocaleString()}`,
    },
    {
      label: "Daily Budget",
      value: `$${campaign.daily_budget.toLocaleString()}`,
    },
    {
      label: "Created",
      value: new Date(campaign.created_at).toLocaleDateString(),
    },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Campaign Information</CardTitle>
        <CardDescription>Basic campaign details</CardDescription>
      </CardHeader>

      <CardContent className="space-y-4">
        {/* 🔹 Render all items using map */}
        {infoItems.map((item, index) => (
          <div key={index} className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">{item.label}</span>
            <span className="text-sm font-medium text-foreground">
              {item.value}
            </span>
          </div>
        ))}

        {/* 🔹 Platforms section */}
        <div className="flex justify-between">
          <span className="text-sm text-muted-foreground block mb-2">
            Platforms
          </span>
          <div className="flex gap-2 flex-wrap">
            {campaign.platforms.map((platform) => (
              <Badge key={platform} variant="outline" className="capitalize">
                {platform}
              </Badge>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
