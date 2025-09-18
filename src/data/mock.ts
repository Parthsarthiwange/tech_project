import { Campaign, Template, TimeSeriesPoint } from '@/types';

export const campaigns: Campaign[] = [
  { id: 'c1', name: 'Welcome Series', status: 'Sent', scheduledAt: '2025-08-01T09:00:00Z', opens: 1240, clicks: 320 },
  { id: 'c2', name: 'Summer Sale', status: 'Scheduled', scheduledAt: '2025-09-15T14:00:00Z', opens: 0, clicks: 0 },
  { id: 'c3', name: 'Product Update v2.1', status: 'Draft', opens: 0, clicks: 0 },
  { id: 'c4', name: 'Winback Customers', status: 'Sent', scheduledAt: '2025-07-20T16:00:00Z', opens: 980, clicks: 210 },
];

export const templates: Template[] = [
  { id: 't1', name: 'Newsletter Base', subject: 'Monthly Updates', body: 'Hello {{name}},\nHere are our updates...' },
  { id: 't2', name: 'Promotion', subject: 'Limited Time Offer', body: 'Don\'t miss out on our sale!' },
];

export const analyticsSeries: TimeSeriesPoint[] = [
  { date: '2025-08-01', opens: 300, clicks: 75, bounces: 5 },
  { date: '2025-08-08', opens: 420, clicks: 110, bounces: 7 },
  { date: '2025-08-15', opens: 380, clicks: 95, bounces: 6 },
  { date: '2025-08-22', opens: 460, clicks: 130, bounces: 4 },
  { date: '2025-08-29', opens: 520, clicks: 140, bounces: 8 },
];

export interface NewsItem {
  id: string;
  title: string;
  date: string; // ISO or YYYY-MM-DD
  summary: string;
  url?: string;
}

export const totscoNews: NewsItem[] = [
  {
    id: 'n1',
    title: 'TOTSCO announces enhanced reporting for email engagement',
    date: '2025-08-20',
    summary: 'New dashboards and export options make it easier to analyze campaign performance.',
    url: '#'
  },
  {
    id: 'n2',
    title: 'Deliverability tips for the holiday season',
    date: '2025-09-05',
    summary: 'Warm-up schedules, authentication, and list hygiene best practices to boost inbox placement.',
    url: '#'
  },
  {
    id: 'n3',
    title: 'Introducing AI subject line suggestions',
    date: '2025-09-10',
    summary: 'Improve open rates with smart, context-aware subject line ideas directly in the editor.',
    url: '#'
  }
];


