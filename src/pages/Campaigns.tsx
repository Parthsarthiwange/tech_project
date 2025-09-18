import { useState } from 'react';
import { Card, Button, Badge, Tabs } from '@/components/ui';
import ScheduleModal from '@/components/ScheduleModal';
import { campaigns as mockCampaigns } from '@/data/mock';
import { Campaign } from '@/types';
import { Link } from 'react-router-dom';

export default function Campaigns() {
  const [campaigns, setCampaigns] = useState<Campaign[]>(mockCampaigns);
  const [selectedCampaign, setSelectedCampaign] = useState<Campaign | null>(null);
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<'All' | 'Draft' | 'Scheduled' | 'Sent'>('All');

  const schedule = (c: Campaign) => {
    setSelectedCampaign(c);
    setOpen(true);
  };

  const filtered = campaigns.filter(c => view === 'All' ? true : c.status === view);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">Campaigns</h1>
        <div className="flex items-center gap-3">
          <Tabs tabs={["All","Draft","Scheduled","Sent"]} value={view} onChange={(v) => setView(v as any)} />
          <Link to="/campaigns/new"><Button size="sm">Create Campaign</Button></Link>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map((c) => (
          <Card key={c.id}>
            <div className="flex items-start justify-between">
              <div>
                <div className="text-lg font-semibold">{c.name}</div>
                <div className="mt-2">
                  <Badge color={c.status === 'Sent' ? 'green' : c.status === 'Scheduled' ? 'blue' : 'yellow'}>{c.status}</Badge>
                </div>
                {c.scheduledAt && (
                  <div className="text-sm text-gray-500">Scheduled: {new Date(c.scheduledAt).toLocaleString()}</div>
                )}
              </div>
              <Link to={`/campaigns/${c.id}`} className="text-primary hover:underline text-sm">Edit</Link>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2 text-center">
              <div>
                <div className="text-xs text-gray-500">Opens</div>
                <div className="font-semibold">{c.opens}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Clicks</div>
                <div className="font-semibold">{c.clicks}</div>
              </div>
              <div>
                <div className="text-xs text-gray-500">Open %</div>
                <div className="font-semibold">{c.opens ? Math.round((c.clicks / Math.max(c.opens, 1)) * 100) : 0}%</div>
              </div>
            </div>
            <div className="mt-4 flex justify-end">
              <Button onClick={() => schedule(c)} className="w-full sm:w-auto" variant="secondary">Schedule Email</Button>
            </div>
          </Card>
        ))}
      </div>

      <ScheduleModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={({ mode, datetime, timezone }) => {
          if (!selectedCampaign) return;
          setCampaigns(prev => prev.map(pc => pc.id === selectedCampaign.id ? {
            ...pc,
            status: mode === 'now' ? 'Sent' : 'Scheduled',
            scheduledAt: mode === 'now' ? new Date().toISOString() : datetime + 'Z',
          } : pc));
        }}
      />
    </div>
  );
}


