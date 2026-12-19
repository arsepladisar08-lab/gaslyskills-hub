import React, { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  AppWindow,
  ArrowRight,
  BookOpen,
  Calendar,
  Command,
  Download,
  Home,
  Keyboard,
  Lock,
  Moon,
  Search,
  LayoutGrid,
  ShieldCheck,
  Sun,
  User,
  X
} from 'lucide-react';
import { ActiveTab, AppShowcaseListItem, GuideListItem, WebinarListItem } from '../types/hub';
import { ThemeMode } from '../lib/theme';
import { useSwipeToClose } from '../lib/useSwipeToClose';
import { useModalA11y } from '../lib/useModalA11y';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  apps: AppShowcaseListItem[];
  guides: GuideListItem[];
  webinars: WebinarListItem[];
  theme: ThemeMode;
  isAdmin: boolean;
  hasActiveMembership: boolean;
  canInstallPwa: boolean;
  onOpenLogin: () => void;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenAppUrl: (url: string) => void;
  onOpenGuide: (slug: string) => void;
  onOpenWebinar: (slug: string) => void;
  onToggleTheme: () => void;
  onInstallPwa: () => void;
  onOpenShortcuts: () => void;
}

interface PaletteItem {
  id: string;
  group: 'Navigasi' | 'WebApps' | 'Panduan & Tips' | 'Webinar' | 'Aksi Cepat';
  title: string;
  subtitle: string;
  badge?: string;
  shortcut?: string;
  icon: React.ReactNode;
  run: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  apps,
  guides,
  webinars,
  theme,
  isAdmin,
  hasActiveMembership,
  canInstallPwa,
  onOpenLogin,
  onSelectTab,
  onOpenAppUrl,
  onOpenGuide,
  onOpenWebinar,
  onToggleTheme,
  onInstallPwa,
  onOpenShortcuts
}) => {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const paletteModalRef = useRef<HTMLDivElement | null>(null);
  const paletteSwipe = useSwipeToClose({ onClose });
  useModalA11y(open, paletteModalRef, onClose);

  useEffect(() => {
    if (open) {
      setQuery('');
      setSelectedIndex(0);
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const allItems = useMemo<PaletteItem[]>(() => {
    const navItems: PaletteItem[] = [
      {
        id: 'nav-beranda',
        group: 'Navigasi',
        title: 'Beranda Ekosistem',
        subtitle: 'Ringkasan metrik & sorotan utama',
        shortcut: '1',
        icon: <Home className="w-4 h-4" />,
        run: () => onSelectTab('beranda')
      },
      {
        id: 'nav-galeri',
        group: 'Navigasi',
        title: 'Galeri WebApps',
        subtitle: `${apps.length} aplikasi siap pakai karya komunitas`,
        shortcut: '2',
        icon: <AppWindow className="w-4 h-4" />,
        run: () => onSelectTab('galeri')
      },
      {
        id: 'nav-panduan',
        group: 'Navigasi',
        title: 'Direktori Panduan & Tips',
        subtitle: `${guides.length} dokumentasi & catatan praktik`,
        shortcut: '3',
        icon: <BookOpen className="w-4 h-4" />,
        run: () => onSelectTab('panduan')
      },
      {
        id: 'nav-webinar',
        group: 'Navigasi',
        title: 'Jadwal Webinar Komunitas',
        subtitle: `${webinars.length} sesi live workshop & arsip rekaman`,
        shortcut: '4',
        icon: <Calendar className="w-4 h-4" />,
        run: () => onSelectTab('webinar')
      },
      {
        id: 'nav-member',
        group: 'Navigasi',
        title: 'Area Member & Favorit',
        subtitle: 'Bookmark tersimpan dan status pendaftaran',
        shortcut: '5',
        icon: <User className="w-4 h-4" />,
        run: () => onSelectTab('member')
      }
    ];

    if (isAdmin) {
      navItems.push({
        id: 'nav-admin',
        group: 'Navigasi',
        title: 'Panel Admin CMS',
        subtitle: 'Kelola katalog WebApps & Google Sheets Bridge',
        badge: 'ADMIN',
        icon: <ShieldCheck className="w-4 h-4" />,
        run: () => onSelectTab('admin')
      });
    }

    const appItems: PaletteItem[] = apps.map((app) => {
      const locked = app.badge_type === 'MEMBER' && !hasActiveMembership;
      return {
        id: `app-${app.id}`,
        group: 'WebApps',
        title: app.title,
        subtitle: app.summary,
        badge: locked ? 'Terkunci' : app.category,
        icon: locked ? (
          <Lock className="w-4 h-4 text-text-helper" />
        ) : (
          <LayoutGrid className="w-4 h-4 text-accent-stroke" />
        ),
        run: () => (locked ? onOpenLogin() : onOpenAppUrl(app.app_url))
      };
    });

    const guideItems: PaletteItem[] = guides.map((g) => {
      const locked = g.access_level === 'member' && !hasActiveMembership;
      return {
        id: `guide-${g.id}`,
        group: 'Panduan & Tips',
        title: g.title,
        subtitle: g.excerpt,
        badge: locked ? 'Terkunci' : g.guide_type === 'guide' ? 'Panduan' : 'Tips',
        icon: locked ? (
          <Lock className="w-4 h-4 text-text-helper" />
        ) : (
          <BookOpen className="w-4 h-4 text-accent-sky-stroke" />
        ),
        run: () => (locked ? onOpenLogin() : onOpenGuide(g.slug))
      };
    });

    const webinarItems: PaletteItem[] = webinars.map((w) => {
      const locked = w.status === 'completed' && !hasActiveMembership;
      return {
        id: `webinar-${w.id}`,
        group: 'Webinar',
        title: w.title,
        subtitle: locked ? w.summary : `Pemateri: ${w.speaker_name}`,
        badge: locked ? 'Terkunci' : w.status === 'upcoming' ? 'Mendatang' : 'Rekaman',
        icon: locked ? (
          <Lock className="w-4 h-4 text-text-helper" />
        ) : (
          <Calendar className="w-4 h-4 text-accent-lavender-stroke" />
        ),
        run: () => (locked ? onOpenLogin() : onOpenWebinar(w.slug))
      };
    });

    const actionItems: PaletteItem[] = [
      {
        id: 'act-theme',
        group: 'Aksi Cepat',
        title: theme === 'dark' ? 'Beralih ke Mode Terang' : 'Beralih ke Mode Gelap Pastel',
        subtitle: 'Transisi radial lembut untuk seluruh tampilan',
        shortcut: 'D',
        icon: theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />,
        run: onToggleTheme
      },
      {
        id: 'act-shortcuts',
        group: 'Aksi Cepat',
        title: 'Lihat Semua Pintasan Keyboard',
        subtitle: 'Daftar lengkap shortcut navigasi cepat',
        shortcut: '?',
        icon: <Keyboard className="w-4 h-4" />,
        run: onOpenShortcuts
      }
    ];

    if (canInstallPwa) {
      actionItems.unshift({
        id: 'act-pwa',
        group: 'Aksi Cepat',
        title: 'Install Gaslyskills.hub sebagai Aplikasi',
        subtitle: 'Akses cepat dari layar utama perangkat Anda',
        badge: 'PWA',
        icon: <Download className="w-4 h-4" />,
        run: onInstallPwa
      });
    }

    return [...navItems, ...appItems, ...guideItems, ...webinarItems, ...actionItems];
  }, [
    apps,
    canInstallPwa,
    guides,
    isAdmin,
    onInstallPwa,
    onOpenAppUrl,
    onOpenGuide,
    onOpenWebinar,
    onOpenShortcuts,
    onSelectTab,
    onToggleTheme,
    theme,
    webinars
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return allItems.filter(
        (item) => item.group === 'Navigasi' || item.group === 'Aksi Cepat'
      );
    }
    return allItems.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        (item.badge && item.badge.toLowerCase().includes(q)) ||
        item.group.toLowerCase().includes(q)
    );
  }, [allItems, query]);

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setSelectedIndex((prev) => (filtered.length > 0 ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setSelectedIndex((prev) =>
          filtered.length > 0 ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[selectedIndex]) {
        e.preventDefault();
        const chosen = filtered[selectedIndex];
        onClose();
        chosen.run();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [filtered, onClose, open, selectedIndex]);

  const grouped = useMemo(() => {
    const groups: Array<{ name: PaletteItem['group']; items: Array<{ item: PaletteItem; flatIdx: number }> }> = [];
    filtered.forEach((item, flatIdx) => {
      const existing = groups.find((g) => g.name === item.group);
      if (existing) {
        existing.items.push({ item, flatIdx });
      } else {
        groups.push({ name: item.group, items: [{ item, flatIdx }] });
      }
    });
    return groups;
  }, [filtered]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={paletteModalRef}
          role="dialog"
          aria-modal="true"
          aria-label="Command Palette Pencarian Cepat"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-50 flex items-start justify-center bg-black/60 px-3 pt-16 sm:pt-24"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 460, damping: 32 }}
            {...paletteSwipe.swipeHandlers}
            style={paletteSwipe.swipeStyle}
            className="w-full max-w-xl rounded-2xl bg-surface border border-border-subtle saas-modal overflow-hidden flex flex-col max-h-[75vh]"
          >
            <div className="sm:hidden pt-2 pb-0.5 flex justify-center bg-surface">
              <div className="w-10 h-1 rounded-full bg-border-subtle" />
            </div>
            {/* Search Input Bar */}
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-border-subtle">
              <Search className="w-4 h-4 text-accent-stroke shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik perintah, cari WebApp, panduan, atau webinar..."
                className="flex-1 bg-transparent text-sm font-medium text-text-primary placeholder:text-text-helper focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-tangerine/60 rounded-lg px-1"
              />
              {query && (
                <button
                  type="button"
                  aria-label="Bersihkan pencarian"
                  onClick={() => setQuery('')}
                  className="min-w-[44px] min-h-[44px] -my-2 inline-flex items-center justify-center rounded-xl text-text-helper hover:text-text-primary hover:bg-bg-soft"
                >
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              )}
              <kbd className="hidden sm:inline-flex items-center px-1.5 py-0.5 rounded-md bg-bg-soft border border-border-subtle font-mono text-[10px] font-semibold text-text-helper">
                ESC
              </kbd>
            </div>

            {/* Results List */}
            <div className="overflow-y-auto p-2 space-y-3">
              {grouped.length === 0 ? (
                <div className="py-10 text-center space-y-1.5">
                  <p className="text-sm font-bold text-text-primary">
                    Tidak ada hasil untuk &ldquo;{query}&rdquo;
                  </p>
                  <p className="text-xs text-text-helper">
                    Coba kata kunci lain seperti &ldquo;Kasir&rdquo;, &ldquo;Stok&rdquo;, atau &ldquo;Webinar&rdquo;.
                  </p>
                </div>
              ) : (
                grouped.map((group) => (
                  <div key={group.name} className="space-y-1">
                    <div className="px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-text-helper">
                      {group.name}
                    </div>
                    {group.items.map(({ item, flatIdx }) => {
                      const active = flatIdx === selectedIndex;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onMouseEnter={() => setSelectedIndex(flatIdx)}
                          onClick={() => {
                            onClose();
                            item.run();
                          }}
                          className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl text-left transition-colors ${
                            active
                              ? 'bg-accent-tangerine/15 text-text-primary'
                              : 'text-text-secondary hover:bg-bg-soft'
                          }`}
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <span
                              className={`w-8 h-8 rounded-lg inline-flex items-center justify-center shrink-0 border transition-colors ${
                                active
                                  ? 'bg-accent-tangerine text-on-accent-tangerine border-accent-tangerine'
                                  : 'bg-bg-soft text-text-secondary border-border-subtle'
                              }`}
                            >
                              {item.icon}
                            </span>
                            <div className="min-w-0">
                              <div className="flex items-center gap-2">
                                <span className="text-sm font-bold text-text-primary truncate">
                                  {item.title}
                                </span>
                                {item.badge && (
                                  <span className="px-2 py-0.5 rounded-full bg-bg-soft border border-border-subtle text-[10px] font-bold text-text-secondary shrink-0">
                                    {item.badge}
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-text-helper truncate">{item.subtitle}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {item.shortcut ? (
                              <kbd className="px-1.5 py-0.5 rounded-md bg-bg-soft border border-border-subtle font-mono text-[10px] font-bold text-text-secondary">
                                {item.shortcut}
                              </kbd>
                            ) : (
                              active && <ArrowRight className="w-3.5 h-3.5 text-accent-stroke" />
                            )}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                ))
              )}
            </div>

            {/* Footer Hints */}
            <div className="px-4 py-2.5 border-t border-border-subtle bg-bg-soft/60 flex items-center justify-between text-[11px] text-text-helper">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1 py-0.5 rounded bg-surface border border-border-subtle font-mono text-[10px]">
                    ↑↓
                  </kbd>
                  Navigasi
                </span>
                <span className="inline-flex items-center gap-1">
                  <kbd className="px-1 py-0.5 rounded bg-surface border border-border-subtle font-mono text-[10px]">
                    ↵
                  </kbd>
                  Pilih
                </span>
              </div>
              <span className="inline-flex items-center gap-1 font-medium">
                <Command className="w-3 h-3" aria-hidden="true" />
                Gaslyskills Command
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
