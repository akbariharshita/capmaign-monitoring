import React from "react";

interface StreamInsight {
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

interface StreamHistoryListProps {
  data: StreamInsight[] | StreamInsight | null | undefined;
}

export default function StreamHistoryList({ data }: StreamHistoryListProps) {
  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div className="p-4 text-center text-muted-foreground">
        No live updates yet...
      </div>
    );
  }

  return (
    <div className="p-4 space-y-2">
      <h3 className="text-sm font-semibold">Live Stream Updates</h3>

      {data.map((item, index) => (
        <div key={index} className="p-2 bg-muted rounded">
          <div className="text-xs text-muted-foreground">
            {new Date(item.timestamp).toLocaleTimeString()}
          </div>
          <div className="text-sm">Impressions: {item.impressions}</div>
          <div className="text-sm">Clicks: {item.clicks}</div>
          <div className="text-sm">Spend: ₹{item.spend}</div>
        </div>
      ))}
    </div>
  );
}
