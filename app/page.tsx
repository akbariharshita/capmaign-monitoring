"use client";
import StatsGrid from "@/components/campaigns/StatsGrid";
import CampaignStatusChart from "@/components/campaigns/CampaignStatusCharts";
import CampaignsTable from "@/components/campaigns/CampaignsTable";
import { useCampaigns } from "@/hooks/compaigns/useCampaigns";

export default function CampaignsDashboard() {
  const { campaigns, insights, loading, error } = useCampaigns();

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading campaigns...</div>
      </div>
    );
  }

  if (error || !insights || campaigns.length === 0) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-destructive">
          {error || "Failed to load campaigns"}
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground text-balance">
            Campaign Analytics
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor and analyze your advertising campaigns
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <StatsGrid insights={insights} />
        <div className="w-[50%] mb-10">
          <CampaignStatusChart insights={insights} />
        </div>
        <CampaignsTable campaigns={campaigns} />
      </div>
    </div>
  );
}
