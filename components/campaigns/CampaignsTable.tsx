import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ArrowRight } from "lucide-react";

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

interface CampaignsTableProps {
  campaigns: Campaign[];
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "active":
      return "bg-blue-300/30 text-blue-600";
    case "paused":
      return "bg-yellow-300/30 text-yellow-600";
    case "completed":
      return "bg-green-300/30 text-green-600";
    default:
      return "bg-gray-200";
  }
};

const capitalize = (str: string) =>
  str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();

export default function CampaignsTable({ campaigns }: CampaignsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>All Campaigns</CardTitle>
        <CardDescription>
          Click on a campaign to view detailed insights
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Campaign
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Status
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Platforms
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                  Budget
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground">
                  Daily
                </th>
                <th className="text-left py-3 px-4 text-sm font-medium text-muted-foreground">
                  Created
                </th>
                <th className="text-right py-3 px-4 text-sm font-medium text-muted-foreground"></th>
              </tr>
            </thead>
            <tbody>
              {campaigns.map((campaign) => (
                <tr
                  key={campaign.id}
                  className="border-b border-border hover:bg-muted/50 transition-colors"
                >
                  <td className="py-3 px-4 text-sm font-medium text-foreground">
                    {campaign.name}
                  </td>
                  <td className="py-3 px-4">
                    <Badge
                      className={getStatusColor(campaign.status)}
                      variant="secondary"
                    >
                      {capitalize(campaign.status)}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex gap-1 flex-wrap">
                      {campaign.platforms.map((platform) => (
                        <Badge
                          key={platform}
                          variant="outline"
                          className="text-xs"
                        >
                          {platform}
                        </Badge>
                      ))}
                    </div>
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-foreground">
                    ${campaign.budget.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-sm text-right text-muted-foreground">
                    ${campaign.daily_budget.toLocaleString()}
                  </td>
                  <td className="py-3 px-4 text-sm text-muted-foreground">
                    {new Date(campaign.created_at).toLocaleDateString()}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <Link
                      href={`/campaigns/${campaign.id}`}
                      className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline"
                    >
                      View
                      <ArrowRight className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
