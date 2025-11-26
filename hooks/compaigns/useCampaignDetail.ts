import { useEffect, useState } from "react";
import { campaignService } from "@/services/campaignService";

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

interface CampaignInsights {
  campaign_id: string;
  timestamp: string;
  impressions: number;
  clicks: number;
  conversions: number;
  spend: number;
  ctr: number;
  cpc: number;
  conversion_rate: number;
}

export function useCampaignDetail(campaignId: string) {
  const [campaign, setCampaign] = useState<Campaign | null>(null);
  const [insights, setInsights] = useState<CampaignInsights | null>(null);
  const [streamInsights, setStreamInsights] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCampaignData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Load campaign & first insights
        const [campaignData, insightsData] = await Promise.all([
          campaignService.getCampaignsById(campaignId),
          campaignService.getCampaignsInsightsById(campaignId),
        ]);

        setCampaign(campaignData.campaign || null);
        setInsights(insightsData.insights || null);

        // 🔥 Setup SSE Stream
        const eventSource = new EventSource(
          `/api/campaigns/${campaignId}/insights/stream`
        );

        eventSource.onmessage = (event) => {
          const parsed = JSON.parse(event.data);

          // Append event to array
          setStreamInsights((prev) => [parsed, ...prev]); // newest on top
        };

        eventSource.onerror = () => {
          console.error("SSE connection error");
          eventSource.close();
        };

        return () => {
          eventSource.close();
        };
      } catch (err) {
        console.error("Error fetching campaign data:", err);
        setError("Failed to load campaign details");
      } finally {
        setLoading(false);
      }
    };

    if (campaignId) fetchCampaignData();
  }, [campaignId]);

  return { campaign, insights, streamInsights, loading, error };
}
