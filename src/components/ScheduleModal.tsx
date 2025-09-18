import { useState } from 'react';
import { Button, Modal } from '@/components/ui';

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (payload: { mode: 'now' | 'later'; datetime?: string; timezone?: string }) => void;
}

export default function ScheduleModal({ open, onClose, onConfirm }: Props) {
  const [mode, setMode] = useState<'now' | 'later'>('later');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [timezone, setTimezone] = useState('UTC');

  return (
    <Modal open={open} onClose={onClose} title="Schedule Email">
      <div className="space-y-4">
        <div className="flex gap-4">
          <button
            className={`flex-1 rounded-lg border px-4 py-2 ${mode === 'now' ? 'border-primary text-primary' : 'border-gray-200'}`}
            onClick={() => setMode('now')}
          >
            Send Now
          </button>
          <button
            className={`flex-1 rounded-lg border px-4 py-2 ${mode === 'later' ? 'border-primary text-primary' : 'border-gray-200'}`}
            onClick={() => setMode('later')}
          >
            Schedule Later
          </button>
        </div>

        {mode === 'later' && (
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label className="block text-sm text-gray-600 mb-1">Date</label>
              <input type="date" className="w-full rounded-lg border border-gray-200 px-3 py-2" value={date} onChange={(e) => setDate(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Time</label>
              <input type="time" className="w-full rounded-lg border border-gray-200 px-3 py-2" value={time} onChange={(e) => setTime(e.target.value)} />
            </div>
            <div>
              <label className="block text-sm text-gray-600 mb-1">Timezone</label>
              <select className="w-full rounded-lg border border-gray-200 px-3 py-2" value={timezone} onChange={(e) => setTimezone(e.target.value)}>
                <option value="UTC">UTC</option>
                <option value="America/New_York">America/New_York</option>
                <option value="Europe/London">Europe/London</option>
                <option value="Asia/Singapore">Asia/Singapore</option>
              </select>
            </div>
          </div>
        )}

        <div className="flex justify-end gap-3 pt-2">
          <button className="px-4 py-2 rounded-lg border border-gray-200" onClick={onClose}>Cancel</button>
          <Button
            onClick={() => {
              if (mode === 'now') onConfirm({ mode: 'now' });
              else onConfirm({ mode: 'later', datetime: `${date}T${time}:00`, timezone });
              onClose();
            }}
          >
            Confirm
          </Button>
        </div>
      </div>
    </Modal>
  );
}




