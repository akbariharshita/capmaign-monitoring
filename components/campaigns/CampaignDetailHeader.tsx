import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ArrowLeft } from "lucide-react";

interface Campaign {
  id: string;
  name: string;
  status: "active" | "paused" | "completed";
}

interface CampaignDetailHeaderProps {
  campaign: Campaign;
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

export default function CampaignDetailHeader({
  campaign,
}: CampaignDetailHeaderProps) {
  return (
    <div className="border-b border-border bg-card">
      <div className="container mx-auto px-4 py-6">
        <div className="flex items-center gap-4 mb-2">
          <Link href="/">
            <Button variant="ghost" size="sm" className="cursor-pointer">
              <ArrowLeft className="h-4 w-4 mr-2" />
              Back
            </Button>
          </Link>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-foreground text-balance">
              {campaign.name}
            </h1>
            <p className="text-muted-foreground mt-1">
              Campaign ID: {campaign.id}
            </p>
          </div>
          <Badge
            className={getStatusColor(campaign.status)}
            variant="secondary"
          >
            {capitalize(campaign.status)}
          </Badge>
        </div>
      </div>
    </div>
  );
}
