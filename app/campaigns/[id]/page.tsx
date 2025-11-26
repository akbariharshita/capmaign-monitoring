"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useCampaignDetail } from "@/hooks/compaigns/useCampaignDetail";
import CampaignDetailHeader from "@/components/campaigns/CampaignDetailHeader";
import CampaignInfoCard from "@/components/campaigns/CampaignInfoCard";
import PerformanceChartCard from "@/components/campaigns/PerformanceChartCard";
import CampaignMetricsGrid from "@/components/campaigns/CampaignMetricsGrid";
import StreamHistoryList from "@/components/campaigns/StreamHistoryList";

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaignId = params.id as string;

  const { campaign, insights, streamInsights, loading, error } =
    useCampaignDetail(campaignId);

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-muted-foreground">Loading campaign details...</div>
      </div>
    );
  }

  if (error || !campaign || !insights) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <div className="text-destructive mb-4">
            {error || "Campaign not found"}
          </div>
          <Button onClick={() => router.push("/")} variant="outline">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <CampaignDetailHeader campaign={campaign} />

      <div className="container mx-auto px-4 py-8">
        <div className="grid gap-6 md:grid-cols-2 mb-8">
          <CampaignInfoCard campaign={campaign} />
          <PerformanceChartCard insights={insights} />
        </div>
        <CampaignMetricsGrid insights={insights} />
        {/* <Card>
          <CardContent className="pt-6">
            <p className="text-xs text-muted-foreground text-center">
              Last updated: {new Date(insights.timestamp).toLocaleString()}
            </p>
          </CardContent>
        </Card> */}
      </div>
      <StreamHistoryList data={streamInsights} />
    </div>
  );
}
