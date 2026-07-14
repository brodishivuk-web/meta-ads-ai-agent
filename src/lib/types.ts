export type CampaignObjective =
  | "LEAD_GENERATION"
  | "TRAFFIC"
  | "CONVERSIONS"
  | "BRAND_AWARENESS"
  | "ENGAGEMENT";

export type CampaignStatus = "DRAFT" | "ACTIVE" | "PAUSED" | "COMPLETED";

export interface User {
  id: string;
  name: string;
  email: string;
  metaApiToken: string | null;
  openAiApiKey: string | null;
  crmWebhookUrl: string | null;
  googleSheetsUrl: string | null;
  notificationEmail: string | null;
}

export interface Campaign {
  id: string;
  name: string;
  objective: CampaignObjective;
  budgetDaily: number;
  status: CampaignStatus;
  audience: string;
  productDescription: string;
  createdAt: string;
  metrics: {
    spend: number;
    impressions: number;
    clicks: number;
    leads: number;
    ctr: number;
    cpl: number;
  };
}

export interface Ad {
  id: string;
  campaignId: string;
  headline: string;
  primaryText: string;
  description: string;
  imagePrompt: string;
  imageUrl: string;
  destinationUrl: string;
  performance: {
    impressions: number;
    clicks: number;
    spend: number;
    leads: number;
  };
}

export type LeadStatus = "NEW" | "CONTACTED" | "QUALIFIED" | "WON" | "LOST";

export interface Lead {
  id: string;
  campaignId: string;
  adId: string;
  name: string;
  phone: string;
  email: string;
  status: LeadStatus;
  receivedAt: string;
}

export interface DailyPoint {
  date: string;
  spend: number;
  leads: number;
  clicks: number;
}
