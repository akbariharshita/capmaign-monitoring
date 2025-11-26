"use client";

import StatsGrid from "@/components/campaigns/StatsGrid";
import CampaignStatusChart from "@/components/campaigns/CampaignStatusCharts";
import CampaignsTable from "@/components/campaigns/CampaignsTable";
import { useCampaigns } from "@/hooks/compaigns/useCampaigns";
import { Loader2 } from "lucide-react";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function CampaignsDashboard() {
  const router = useRouter();
  const { campaigns, insights, loading, error } = useCampaigns();

  useEffect(() => {
    if (error) {
      router.push("/error");
    }
  }, [error, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-8 h-8 animate-spin text-primary" />
          <p className="text-muted-foreground">Loading campaigns...</p>
        </div>
      </div>
    );
  }

  if (!insights || campaigns.length === 0) {
    router.push("/error");
    return null;
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b border-border bg-card">
        <div className="container mx-auto px-4 py-6">
          <h1 className="text-3xl font-bold text-foreground">
            Campaign Analytics
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor and analyze your advertising campaigns.
          </p>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <StatsGrid insights={insights} />

        <div className="md:w-[50%] mb-10">
          <CampaignStatusChart insights={insights} />
        </div>

        <CampaignsTable campaigns={campaigns} />
      </div>
    </div>
  );
}
