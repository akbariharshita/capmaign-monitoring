import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

import { Activity, MousePointer, TrendingUp, DollarSign } from "lucide-react";
import { useSSECampaignInsights } from "@/hooks/compaigns/useSSECampaignInsights";

import ChartCard from "../cards/ChartCard";
import { CustomLineChart } from "../charts/CustomLineChart";
import { MetricCard } from "../cards/MetricCard";

export default function CampaignDashboard({
  campaignId,
}: {
  campaignId: string;
}) {
  const { currentData, historicalData, isConnected, error } =
    useSSECampaignInsights(campaignId);

  const formatCurrency = (value: number) => `$${value.toFixed(2)}`;
  const formatPercentage = (value: number) => `${value.toFixed(2)}%`;
  const formatNumber = (value: number) => value.toLocaleString();

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp);
    return date.toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <Card>
      <CardHeader className="flex flex-row justify-between">
        <CardTitle>Real-time performance metrics for {campaignId}</CardTitle>
        <CardDescription>
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                isConnected ? "bg-green-500 animate-pulse" : "bg-red-500"
              }`}
            />
            <span className="text-sm text-gray-700">
              {isConnected ? "Live" : "Disconnected"}
            </span>
          </div>
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        {error && (
          <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {currentData ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <MetricCard
                title="Impressions"
                value={formatNumber(currentData.impressions)}
                icon={<Activity className="w-6 h-6 text-blue-600" />}
              />

              <MetricCard
                title="Clicks"
                value={formatNumber(currentData.clicks)}
                subtitle={`CTR: ${formatPercentage(currentData.ctr)}`}
                icon={<MousePointer className="w-6 h-6 text-green-600" />}
              />

              <MetricCard
                title="Conversions"
                value={formatNumber(currentData.conversions)}
                subtitle={`Rate: ${formatPercentage(
                  currentData.conversion_rate
                )}`}
                icon={<TrendingUp className="w-6 h-6 text-purple-600" />}
              />

              <MetricCard
                title="Spend"
                value={formatCurrency(currentData.spend)}
                subtitle={`CPC: ${formatCurrency(currentData.cpc)}`}
                icon={<DollarSign className="w-6 h-6 text-orange-600" />}
              />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <ChartCard title="Impressions & Clicks Over Time">
                <CustomLineChart
                  data={historicalData}
                  formatTime={formatTime}
                  lines={[
                    { key: "impressions", color: "#2563EB" },
                    { key: "clicks", color: "#10B981" },
                  ]}
                />
              </ChartCard>

              <ChartCard title="Spend & Conversions Over Time">
                <CustomLineChart
                  data={historicalData}
                  formatTime={formatTime}
                  lines={[
                    { key: "spend", color: "#F59E0B" },
                    { key: "conversions", color: "#8B5CF6" },
                  ]}
                />
              </ChartCard>
            </div>

            <ChartCard title="Performance Rates (CTR, CPC, Conversion Rate)">
              <CustomLineChart
                data={historicalData}
                formatTime={formatTime}
                height={300}
                lines={[
                  { key: "ctr", color: "#06B6D4" },
                  { key: "cpc", color: "#EC4899" },
                  { key: "conversion_rate", color: "#14B8A6" },
                ]}
              />
            </ChartCard>
          </>
        ) : (
          <div className="text-center py-20">
            <p className="text-gray-600 text-lg">
              Connecting to live stream...
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
