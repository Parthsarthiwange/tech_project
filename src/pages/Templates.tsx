import { useState } from 'react';
import { Card, Button } from '@/components/ui';
import { templates as mockTemplates } from '@/data/mock';
import { Template } from '@/types';

export default function Templates() {
  const [templates, setTemplates] = useState<Template[]>(mockTemplates);
  const [name, setName] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const applySuggestion = () => {
    // mock AI suggestion: tweak subject and add formatting
    if (!subject) setSubject('Boost your engagement with these quick wins');
    else setSubject(subject + ' — Proven strategies inside');
    if (!body) setBody('Hi {{name}},\n\nHere are three actionable tips to improve your results this week:\n\n1. Keep subject lines concise (30–50 chars).\n2. Use a single, clear CTA above the fold.\n3. Segment by recent activity for relevance.\n\nBest,\nThe IntelliReach Team');
    else setBody(body + '\n\n— Suggested tweak: Add a single CTA and preview text.');
  };
  

  const add = () => {
    const t: Template = { id: Math.random().toString(36).slice(2), name, subject, body };
    setTemplates((prev) => [t, ...prev]);
    setName(''); setSubject(''); setBody('');
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-semibold">Templates</h1>
      <Card className="p-6">
        <div className="grid gap-3">
          <input className="rounded-lg border border-gray-200 px-3 py-2" placeholder="Template name" value={name} onChange={(e) => setName(e.target.value)} />
          <input className="rounded-lg border border-gray-200 px-3 py-2" placeholder="Subject" value={subject} onChange={(e) => setSubject(e.target.value)} />
          <textarea className="min-h-[140px] rounded-lg border border-gray-200 px-3 py-2" placeholder="Body" value={body} onChange={(e) => setBody(e.target.value)} />
          <div className="flex items-center justify-end gap-2">
            <Button onClick={add}>Create Template</Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {templates.map((t) => (
          <Card key={t.id}>
            <div className="font-semibold">{t.name}</div>
            <div className="text-sm text-gray-500">{t.subject}</div>
            <pre className="mt-3 text-sm whitespace-pre-wrap text-gray-700">{t.body}</pre>
          </Card>
        ))}
      </div>


    </div>
  );
}


