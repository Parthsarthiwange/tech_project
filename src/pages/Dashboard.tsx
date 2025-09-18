import { Card } from '@/components/ui';
import { campaigns } from '@/data/mock';

export default function Dashboard() {
  const total = campaigns.length;
  const scheduled = campaigns.filter(c => c.status === 'Scheduled').length;
  const sent = campaigns.filter(c => c.status === 'Sent').length;
  const totalOpens = campaigns.reduce((a, c) => a + c.opens, 0);
  const totalClicks = campaigns.reduce((a, c) => a + c.clicks, 0);
  const openRate = sent ? Math.round((totalOpens / (sent * 1000)) * 100) : 0; // mock
  const clickRate = sent ? Math.round((totalClicks / (sent * 1000)) * 100) : 0; // mock

  const stats = [
    { label: 'Total Campaigns', value: total },
    { label: 'Scheduled', value: scheduled },
    { label: 'Sent', value: sent },
    { label: 'Open Rate', value: `${openRate}%` },
    { label: 'Click Rate', value: `${clickRate}%` },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
        {stats.map((s) => (
          <Card key={s.label}>
            <div className="text-sm text-gray-500">{s.label}</div>
            <div className="mt-2 text-2xl font-semibold">{s.value}</div>
          </Card>
        ))}
      </div>
    </div>
  );
}


