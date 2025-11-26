import client from "@/lib/client";

export const campaignService = {
  getCampaigns: async (): Promise<any> => {
    const response = await client.get("/campaigns");
    return response.data;
  },

  getCampaignsById: async (id: string): Promise<any> => {
    const response = await client.get(`/campaigns/${id}`);
    return response.data;
  },

  getCampaignsInsights: async (): Promise<any> => {
    const response = await client.get("/campaigns/insights");
    return response.data;
  },

  getCampaignsInsightsById: async (id: string): Promise<any> => {
    const response = await client.get(`/campaigns/${id}/insights`);
    return response.data;
  },

  getCampaignsInsightsStreamById: async (id: string): Promise<any> => {
    const response = await client.get(`/campaigns/${id}/insights/stream`);
    return response.data;
  },
};
