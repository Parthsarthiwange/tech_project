export type CampaignStatus = 'Draft' | 'Scheduled' | 'Sent';

export interface Campaign {
  id: string;
  name: string;
  status: CampaignStatus;
  scheduledAt?: string; // ISO string
  opens: number;
  clicks: number;
}

export interface Template {
  id: string;
  name: string;
  subject: string;
  body: string;
}

export interface TimeSeriesPoint {
  date: string; // YYYY-MM-DD
  opens: number;
  clicks: number;
  bounces: number;
}




