import React from 'react';
import { motion } from 'framer-motion';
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
    <div className="lg:hidden fixed bottom-3 inset-x-3 z-30 pointer-events-none">
      <nav
        aria-label="Navigasi bawah mobile"
        className="pointer-events-auto max-w-md mx-auto rounded-2xl bg-surface/92 backdrop-blur-xl border border-border-subtle shadow-[0_12px_36px_-10px_rgba(24,24,27,0.28)] px-1.5 py-1.5 transition-colors duration-200"
      >
        <div className="grid grid-cols-5 gap-1">
          {ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <motion.button
                key={item.id}
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => onSelectTab(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative min-h-[46px] rounded-xl flex flex-col items-center justify-center gap-0.5 text-[11px] font-semibold transition-colors duration-150 ${
                  isActive
                    ? 'text-on-accent-tangerine font-bold'
                    : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="mobile-nav-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 32 }}
                    className="absolute inset-0 rounded-xl bg-accent-tangerine shadow-sm -z-10"
                  />
                )}
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </motion.button>
            );
          })}
        </div>
      </nav>
    </div>
  );
};
