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

interface Insights {
  timestamp: string;
  total_campaigns: number;
  active_campaigns: number;
  paused_campaigns: number;
  completed_campaigns: number;
  total_impressions: number;
  total_clicks: number;
  total_conversions: number;
  total_spend: number;
  avg_ctr: number;
  avg_cpc: number;
  avg_conversion_rate: number;
}

export function useCampaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>([]);
  const [insights, setInsights] = useState<Insights | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);

        const [campaignsData, insightsData] = await Promise.all([
          campaignService.getCampaigns(),
          campaignService.getCampaignsInsights(),
        ]);

        setCampaigns(campaignsData.campaigns || []);
        setInsights(insightsData.insights || null);
      } catch (err) {
        console.error("Error fetching campaigns data:", err);
        setError("Failed to load campaigns");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return { campaigns, insights, loading, error };
}
