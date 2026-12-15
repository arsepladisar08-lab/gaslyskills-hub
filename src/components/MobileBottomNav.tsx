import React from 'react';
import { BookOpen, Calendar, LayoutGrid, User } from 'lucide-react';
import { ActiveTab } from '../types/hub';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const ITEMS: { id: ActiveTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'galeri', label: 'Galeri', icon: LayoutGrid },
  { id: 'panduan', label: 'Panduan', icon: BookOpen },
  { id: 'webinar', label: 'Webinar', icon: Calendar },
  { id: 'member', label: 'Member', icon: User }
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Navigasi mobile"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: 'var(--border-subtle)'
      }}
      className="fixed bottom-0 inset-x-0 z-30 lg:hidden border-t flex justify-around py-1.5 px-2"
    >
      {ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive =
          activeTab === item.id || (item.id === 'galeri' && activeTab === 'beranda');
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectTab(item.id)}
            style={{ color: isActive ? 'var(--accent-solid)' : 'var(--text-helper)' }}
            className="min-w-[64px] min-h-[44px] flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold"
          >
            <Icon className="w-5 h-5" aria-hidden="true" />
            <span>{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
