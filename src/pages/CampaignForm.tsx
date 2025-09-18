import { useMemo, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
import { campaigns as mockCampaigns, templates } from '@/data/mock';

export default function CampaignForm({ mode }: { mode: 'create' | 'edit' }) {
  const params = useParams();
  const navigate = useNavigate();
  const existing = useMemo(() => mockCampaigns.find(c => c.id === params.id), [params.id]);

  const [name, setName] = useState(existing?.name ?? '');
  const [segment, setSegment] = useState('All Subscribers');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const aiSubject = () => setSubject((prev) => prev ? prev + ' — Don\'t miss out' : 'Don\'t miss our latest updates');
  const aiFormat = () => setBody((prev) => (prev ? prev + '\n\n— Tip: Keep paragraphs short and scannable.' : 'Hello {{name}},\n\nQuick update on what\'s new this week:\n\n• Feature A: Short benefit statement.\n• Feature B: Short benefit statement.\n\nCall to action: https://your-link\n\nThanks,\nIntelliReach Team'));

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-semibold">{mode === 'create' ? 'Create Campaign' : 'Edit Campaign'}</h1>
      </div>

      <Card className="p-6">
        <div className="grid grid-cols-1 gap-5">
          <div>
            <label className="block text-sm text-gray-600 mb-1">Campaign Name</label>
            <input value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2" placeholder="October Newsletter" />
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Audience Segment</label>
            <select value={segment} onChange={(e) => setSegment(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2">
              <option>All Subscribers</option>
              <option>Active Last 30 Days</option>
              <option>High LTV Customers</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Subject Line</label>
            <div className="flex gap-2">
              <input value={subject} onChange={(e) => setSubject(e.target.value)} className="w-full rounded-lg border border-gray-200 px-3 py-2" placeholder="Big news inside!" />
              
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Email Body</label>
            <textarea value={body} onChange={(e) => setBody(e.target.value)} className="min-h-[220px] w-full rounded-lg border border-gray-200 px-3 py-2" placeholder="Write your email..." />
            
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Start from Template</label>
            <div className="flex gap-2 flex-wrap">
              {templates.map(t => (
                <button key={t.id} className="rounded-lg border border-gray-200 px-3 py-2 text-sm hover:border-primary" onClick={() => { setSubject(t.subject); setBody(t.body); }}>
                  {t.name}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-3">
            <button className="px-4 py-2 rounded-lg border border-gray-200" onClick={() => navigate(-1)}>Cancel</button>
            <Button onClick={() => navigate('/campaigns')}>{mode === 'create' ? 'Create' : 'Save Changes'}</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}


