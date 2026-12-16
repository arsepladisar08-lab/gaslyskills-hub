import React from 'react';
import { BookOpen, Calendar, Home, LayoutGrid, User } from 'lucide-react';
import { ActiveTab } from '../types/hub';

interface MobileBottomNavProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
}

const ITEMS: Array<{ id: ActiveTab; label: string; icon: React.FC<{ className?: string }> }> = [
  { id: 'beranda', label: 'Beranda', icon: Home },
  { id: 'galeri', label: 'Galeri', icon: LayoutGrid },
  { id: 'panduan', label: 'Panduan', icon: BookOpen },
  { id: 'webinar', label: 'Webinar', icon: Calendar },
  { id: 'member', label: 'Member', icon: User }
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ activeTab, onSelectTab }) => {
  return (
    <nav
      aria-label="Navigasi bawah mobile"
      className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-surface/95 backdrop-blur border-t border-border-subtle px-2 py-1.5"
    >
      <div className="max-w-lg mx-auto grid grid-cols-5 gap-1">
        {ITEMS.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectTab(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-h-[44px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors duration-150 ${
                isActive
                  ? 'bg-accent-tangerine text-on-accent-tangerine font-bold'
                  : 'text-text-secondary hover:text-text-primary'
              }`}
            >
              <Icon className="w-4 h-4" />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};
