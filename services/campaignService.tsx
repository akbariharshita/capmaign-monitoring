import client from "@/lib/client";

export const campaignService = {
  getCampaigns: async (): Promise<any> => {
    const response = await client.get("/campaigns");
    return response.data;
  },
};
