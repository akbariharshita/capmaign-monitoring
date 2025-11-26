"use client";

import { useParams, useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ArrowLeft, Loader2 } from "lucide-react";
import { useCampaignDetail } from "@/hooks/compaigns/useCampaignDetail";
import CampaignDetailHeader from "@/components/campaigns/CampaignDetailHeader";
import CampaignInfoCard from "@/components/campaigns/CampaignInfoCard";
import PerformanceChartCard from "@/components/campaigns/PerformanceChartCard";
import CampaignMetricsGrid from "@/components/campaigns/CampaignMetricsGrid";
import StreamHistoryList from "@/components/campaigns/StreamHistoryList";
import { useEffect } from "react";

export default function CampaignDetailPage() {
  const params = useParams();
  const router = useRouter();
  const campaignId = params.id as string;

  const { campaign, insights, loading, error } = useCampaignDetail(campaignId);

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
          <p className="text-muted-foreground">Loading campaign Details...</p>
        </div>
      </div>
    );
  }

  if (error || !campaign || !insights) {
    router.push("/error");
    return null;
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
        <StreamHistoryList campaignId={campaignId} />
      </div>
      <div className="py-5 border-t border-gray-300">
        <p className="text-xs text-muted-foreground text-center">
          Last updated: {new Date(insights.timestamp).toLocaleString()}
        </p>
      </div>
    </div>
  );
}
