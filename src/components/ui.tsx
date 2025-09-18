import { motion } from 'framer-motion';
import { ReactNode } from 'react';

export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      layout
      className={`group bg-surface rounded-xl shadow-soft p-4 border border-gray-100 hover:border-gray-200 ${className}`}
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -2 }}
    >
      {children}
    </motion.div>
  );
}

type ButtonVariant = 'primary' | 'secondary' | 'ghost';
type ButtonSize = 'sm' | 'md' | 'lg';

export function Button({ children, className = '', onClick, type = 'button', variant = 'primary', size = 'md' }: { children: ReactNode; className?: string; onClick?: () => void; type?: 'button' | 'submit'; variant?: ButtonVariant; size?: ButtonSize }) {
  const variantClasses: Record<ButtonVariant, string> = {
    primary: 'bg-primary text-white hover:bg-primary-600',
    secondary: 'bg-gray-900 text-white hover:bg-gray-800',
    ghost: 'bg-transparent text-gray-800 hover:bg-gray-100 border border-gray-200',
  };
  const sizeClasses: Record<ButtonSize, string> = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-5 py-3 text-lg',
  };
  return (
    <button
      type={type}
      onClick={onClick}
      className={`inline-flex items-center justify-center rounded-lg active:translate-y-[1px] transition ${variantClasses[variant]} ${sizeClasses[size]} ${className}`}
    >
      {children}
    </button>
  );
}

export function Modal({ open, onClose, title, children }: { open: boolean; onClose: () => void; title: string; children: ReactNode }) {
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/30" onClick={onClose} />
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 16 }}
        className="relative z-10 w-full max-w-lg rounded-xl bg-surface p-6 shadow-soft border border-gray-100"
      >
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button className="text-gray-500 hover:text-gray-700" onClick={onClose}>✕</button>
        </div>
        {children}
      </motion.div>
    </div>
  );
}

export function Badge({ children, color = 'gray' }: { children: ReactNode; color?: 'gray' | 'green' | 'blue' | 'yellow' | 'red' }) {
  const map: Record<string, string> = {
    gray: 'bg-gray-100 text-gray-700 border-gray-200',
    green: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    blue: 'bg-blue-50 text-blue-700 border-blue-200',
    yellow: 'bg-amber-50 text-amber-700 border-amber-200',
    red: 'bg-rose-50 text-rose-700 border-rose-200',
  };
  return <span className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium ${map[color]}`}>{children}</span>;
}

export function Tabs({ tabs, value, onChange }: { tabs: string[]; value: string; onChange: (val: string) => void }) {
  return (
    <div className="inline-flex rounded-lg border border-gray-200 bg-white p-1">
      {tabs.map((t) => {
        const active = t === value;
        return (
          <button
            key={t}
            onClick={() => onChange(t)}
            className={`px-3 py-1.5 text-sm rounded-md transition ${active ? 'bg-primary text-white shadow' : 'text-gray-700 hover:bg-gray-100'}`}
          >
            {t}
          </button>
        );
      })}
    </div>
  );
}


