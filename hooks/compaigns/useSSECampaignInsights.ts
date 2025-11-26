import { useEffect, useRef, useState } from "react";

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

export function useSSECampaignInsights(campaignId: string) {
  const [currentData, setCurrentData] = useState<CampaignInsights | null>(null);
  const [historicalData, setHistoricalData] = useState<CampaignInsights[]>([]);
  const [isConnected, setIsConnected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const eventSourceRef = useRef<EventSource | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const reconnectAttemptsRef = useRef(0);
  const maxReconnectAttempts = 5;
  const baseReconnectDelay = 1000;

  const connect = () => {
    if (!campaignId) return;

    if (eventSourceRef.current) {
      eventSourceRef.current.close();
      eventSourceRef.current = null;
    }

    const url = `${process.env.NEXT_PUBLIC_API_URL}campaigns/${campaignId}/insights/stream`;

    try {
      const eventSource = new EventSource(url);
      eventSourceRef.current = eventSource;

      eventSource.onopen = () => {
        console.log("SSE connection established");
        setIsConnected(true);
        setError(null);
        reconnectAttemptsRef.current = 0;
      };

      eventSource.onmessage = (event) => {
        try {
          const data: CampaignInsights = JSON.parse(event.data);
          setCurrentData(data);
          setHistoricalData((prev) => {
            const newData = [...prev, data];
            return newData.slice(-20);
          });
        } catch (err) {
          console.error("Error parsing SSE data:", err);
        }
      };

      eventSource.onerror = (e) => {
        console.error("SSE connection error:", e);
        setIsConnected(false);

        if (eventSourceRef.current) {
          eventSourceRef.current.close();
          eventSourceRef.current = null;
        }

        if (reconnectAttemptsRef.current < maxReconnectAttempts) {
          const delay = Math.min(
            baseReconnectDelay * Math.pow(2, reconnectAttemptsRef.current),
            30000
          );

          reconnectAttemptsRef.current++;
          setError(
            `Connection lost. Reconnecting in ${(delay / 1000).toFixed(
              0
            )}s... (Attempt ${
              reconnectAttemptsRef.current
            }/${maxReconnectAttempts})`
          );

          reconnectTimeoutRef.current = setTimeout(() => {
            console.log(
              `Reconnecting... (Attempt ${reconnectAttemptsRef.current})`
            );
            connect();
          }, delay);
        } else {
          setError(
            `Connection failed after ${maxReconnectAttempts} attempts. Please refresh the page.`
          );
        }
      };
    } catch (err) {
      console.error("Failed to establish SSE connection:", err);
      setError("Failed to establish connection");
      setIsConnected(false);
    }
  };

  useEffect(() => {
    connect();

    return () => {
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
        reconnectTimeoutRef.current = null;
      }

      if (eventSourceRef.current) {
        eventSourceRef.current.close();
        eventSourceRef.current = null;
      }
    };
  }, [campaignId]);

  const reconnect = () => {
    reconnectAttemptsRef.current = 0;
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
    }
    connect();
  };

  return {
    currentData,
    historicalData,
    isConnected,
    error,
    reconnect,
  };
}
