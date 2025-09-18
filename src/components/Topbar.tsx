import { useState } from 'react';
import { NavLink } from 'react-router-dom';

export default function Topbar() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden sticky top-0 z-40 bg-surface border-b shadow-soft">
      <div className="flex items-center justify-between px-4 py-3">
        <div className="font-semibold">IntelliReach</div>
        <button className="p-2" onClick={() => setOpen(o => !o)}>☰</button>
      </div>
      {open && (
        <div className="px-2 pb-3 space-y-1">
          {[
            { to: '/dashboard', label: 'Dashboard' },
            { to: '/campaigns', label: 'Campaigns' },
            { to: '/templates', label: 'Templates' },
            { to: '/analytics', label: 'Analytics' },
            { to: '/settings', label: 'Settings' },
          ].map((item) => (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => `block rounded-lg px-3 py-2 ${isActive ? 'bg-primary text-white' : 'hover:bg-gray-100'}`} onClick={() => setOpen(false)}>
              {item.label}
            </NavLink>
          ))}
        </div>
      )}
    </div>
  );
}


