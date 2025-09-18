const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// In-memory data
let campaigns = [
  { id: 'c1', name: 'Welcome Series', status: 'Sent', scheduledAt: '2025-08-01T09:00:00Z', opens: 1240, clicks: 320 },
  { id: 'c2', name: 'Summer Sale', status: 'Scheduled', scheduledAt: '2025-09-15T14:00:00Z', opens: 0, clicks: 0 },
  { id: 'c3', name: 'Product Update v2.1', status: 'Draft', opens: 0, clicks: 0 },
];
let templates = [
  { id: 't1', name: 'Newsletter Base', subject: 'Monthly Updates', body: 'Hello {{name}},\nHere are our updates...' },
  { id: 't2', name: 'Promotion', subject: 'Limited Time Offer', body: "Don't miss out on our sale!" },
];
let analytics = [
  { date: '2025-08-01', opens: 300, clicks: 75, bounces: 5 },
  { date: '2025-08-08', opens: 420, clicks: 110, bounces: 7 },
  { date: '2025-08-15', opens: 380, clicks: 95, bounces: 6 },
  { date: '2025-08-22', opens: 460, clicks: 130, bounces: 4 },
  { date: '2025-08-29', opens: 520, clicks: 140, bounces: 8 },
];

app.get('/health', (req, res) => res.json({ ok: true }));

// Campaigns
app.get('/campaigns', (req, res) => res.json(campaigns));
app.get('/campaigns/:id', (req, res) => {
  const found = campaigns.find(c => c.id === req.params.id);
  if (!found) return res.status(404).json({ error: 'Not found' });
  res.json(found);
});
app.post('/campaigns', (req, res) => {
  const { name, status = 'Draft', scheduledAt } = req.body || {};
  if (!name || typeof name !== 'string') return res.status(400).json({ error: 'name required' });
  const id = Math.random().toString(36).slice(2);
  const c = { id, name, status, scheduledAt, opens: 0, clicks: 0 };
  campaigns.unshift(c);
  res.status(201).json(c);
});
app.put('/campaigns/:id', (req, res) => {
  const idx = campaigns.findIndex(c => c.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  const u = req.body || {};
  campaigns[idx] = { ...campaigns[idx], ...u };
  res.json(campaigns[idx]);
});
app.delete('/campaigns/:id', (req, res) => {
  const before = campaigns.length;
  campaigns = campaigns.filter(c => c.id !== req.params.id);
  if (campaigns.length === before) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});
app.post('/campaigns/:id/schedule', (req, res) => {
  const c = campaigns.find(cp => cp.id === req.params.id);
  if (!c) return res.status(404).json({ error: 'Not found' });
  const { mode, datetime } = req.body || {};
  if (mode === 'now') {
    c.status = 'Sent';
    c.scheduledAt = new Date().toISOString();
  } else {
    c.status = 'Scheduled';
    c.scheduledAt = datetime || new Date().toISOString();
  }
  res.json(c);
});

// Templates
app.get('/templates', (req, res) => res.json(templates));
app.post('/templates', (req, res) => {
  const { name, subject, body } = req.body || {};
  if (!name || !subject || !body) return res.status(400).json({ error: 'name, subject, body required' });
  const t = { id: Math.random().toString(36).slice(2), name, subject, body };
  templates.unshift(t);
  res.status(201).json(t);
});
app.put('/templates/:id', (req, res) => {
  const idx = templates.findIndex(t => t.id === req.params.id);
  if (idx === -1) return res.status(404).json({ error: 'Not found' });
  templates[idx] = { ...templates[idx], ...(req.body || {}) };
  res.json(templates[idx]);
});
app.delete('/templates/:id', (req, res) => {
  const before = templates.length;
  templates = templates.filter(t => t.id !== req.params.id);
  if (templates.length === before) return res.status(404).json({ error: 'Not found' });
  res.status(204).send();
});

// Analytics
app.get('/analytics', (req, res) => res.json(analytics));

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));



