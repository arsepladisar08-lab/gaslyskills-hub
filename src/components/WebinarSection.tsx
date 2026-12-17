import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  CalendarPlus,
  CheckCircle2,
  Clock,
  Download,
  Globe,
  Info,
  Lock,
  PlayCircle,
  Sparkles,
  UserCheck,
  X
} from 'lucide-react';
import { fetchWebinarsList } from '../lib/supabaseClient';
import { buildGoogleCalendarUrl, downloadWebinarIcs } from '../lib/calendarLinks';
import { WebinarListItem } from '../types/hub';

interface WebinarSectionProps {
  registeredWebinarIds: string[];
  hasActiveMembership: boolean;
  onRegisterWebinar: (webinarId: string) => void;
  onOpenLogin: () => void;
}

function formatWibDateParts(iso: string): {
  dayLabel: string;
  timeLabel: string;
  fullLabel: string;
  countdownBadge: string | null;
} {
  const d = new Date(iso);
  const dayLabel = new Intl.DateTimeFormat('id-ID', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
    timeZone: 'Asia/Jakarta'
  })
    .format(d)
    .toUpperCase();
  const timeLabel = `${new Intl.DateTimeFormat('id-ID', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
    timeZone: 'Asia/Jakarta'
  }).format(d)} WIB`;
  const fullLabel = `${new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta'
  }).format(d)} • ${timeLabel}`;

  const diffDays = Math.ceil((d.getTime() - Date.now()) / (1000 * 60 * 60 * 24));
  let countdownBadge: string | null = null;
  if (diffDays === 0) countdownBadge = 'Hari Ini';
  else if (diffDays > 0 && diffDays <= 30) countdownBadge = `H-${diffDays} Hari`;

  return { dayLabel, timeLabel, fullLabel, countdownBadge };
}

export const WebinarSection: React.FC<WebinarSectionProps> = ({
  registeredWebinarIds,
  hasActiveMembership,
  onRegisterWebinar,
  onOpenLogin
}) => {
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');
  const [selectedWebinar, setSelectedWebinar] = useState<WebinarListItem | null>(null);

  useEffect(() => {
    if (!selectedWebinar) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWebinar(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedWebinar]);

  const { data, isLoading } = useQuery({
    queryKey: ['webinars-list'],
    queryFn: fetchWebinarsList
  });

  const allWebinars = data || [];
  const upcomingCount = allWebinars.filter((w) => w.status === 'upcoming').length;
  const completedCount = allWebinars.filter((w) => w.status === 'completed').length;
  const webinars = allWebinars.filter((w) => w.status === tab);

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-12">
      {/* Header + Sliding Pill Tabs */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Sesi praktik langsung &amp; tanya jawab
          </span>
          <div className="flex items-center gap-3">
            <h1 className="font-display font-extrabold text-3xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
              Webinar Komunitas
            </h1>
            <svg
              width="48"
              height="24"
              viewBox="0 0 64 26"
              className="w-12 h-6 shrink-0 hidden sm:block"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 18C18 22 36 16 56 6M56 6L46 4M56 6L52 16"
                stroke="var(--accent-stroke)"
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        <div
          role="tablist"
          aria-label="Tab jadwal webinar"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft border border-border-subtle/70 self-start sm:self-auto"
        >
          {(
            [
              { id: 'upcoming', label: 'Jadwal Mendatang', count: upcomingCount },
              { id: 'completed', label: 'Arsip & Rekaman', count: completedCount }
            ] as const
          ).map((t) => {
            const active = tab === t.id;
            return (
              <button
                key={t.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setTab(t.id)}
                className={`relative inline-flex items-center justify-center gap-1.5 min-h-[38px] px-4 py-1.5 rounded-full text-xs sm:text-sm font-bold whitespace-nowrap transition-colors ${
                  active ? 'text-on-accent-tangerine' : 'text-text-secondary hover:text-text-primary'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="webinar-tab-pill"
                    transition={{ type: 'spring', stiffness: 440, damping: 34 }}
                    className="absolute inset-0 rounded-full bg-accent-tangerine shadow-sm"
                  />
                )}
                <span className="relative z-10">{t.label}</span>
                <span
                  className={`relative z-10 px-1.5 py-0.2 rounded-full font-mono text-[11px] tabular-nums ${
                    active
                      ? 'bg-black/10 text-on-accent-tangerine'
                      : 'bg-surface text-text-helper'
                  }`}
                >
                  {t.count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="h-36 rounded-2xl border border-border-subtle bg-surface p-5 saas-card"
            >
              <div className="h-full rounded-xl saas-shimmer" />
            </div>
          ))}
        </div>
      ) : webinars.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-surface p-10 text-center saas-card">
          <p className="text-sm font-semibold text-text-secondary">
            Belum ada sesi pada tab ini. Pantau terus jadwal terbaru komunitas Gaslyskills.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {webinars.map((w: WebinarListItem, idx: number) => {
            const { dayLabel, timeLabel, countdownBadge } = formatWibDateParts(w.scheduled_at);
            const isRegistered = registeredWebinarIds.includes(w.id);

            return (
              <motion.article
                key={w.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.05, 0.25) }}
                whileHover={{ y: -2 }}
                className="group bg-surface border border-border-subtle rounded-2xl p-5 lg:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:border-accent-tangerine/70 saas-card"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 flex-1">
                  {/* WIB Date/Time Block */}
                  <div className="shrink-0 sm:w-36 rounded-xl bg-bg-soft border border-border-subtle/70 text-on-bg-soft p-3.5 flex flex-col items-start sm:items-center justify-center gap-1">
                    <span className="font-mono text-xs font-semibold text-text-secondary uppercase tabular-nums">
                      {dayLabel}
                    </span>
                    <span className="font-display font-bold text-[17px] text-text-primary tabular-nums">
                      {timeLabel}
                    </span>
                    <span className="font-mono text-[11px] text-text-helper tabular-nums">
                      {w.duration_min} menit
                    </span>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                        <Sparkles className="w-3 h-3" aria-hidden="true" />
                        {w.status === 'upcoming' ? 'Live Workshop' : 'Rekaman Sesi'}
                      </span>
                      {w.status === 'upcoming' && countdownBadge && (
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-accent-sage text-on-accent-sage font-mono text-[11px] font-bold">
                          {countdownBadge}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-bg-soft text-text-secondary text-xs font-semibold">
                        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                        Pemateri: {w.speaker_name}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedWebinar(w)}
                      className="text-left font-display font-bold text-[17px] leading-[23px] text-text-primary group-hover:text-accent-stroke transition-colors"
                    >
                      {w.title}
                    </button>
                    <p className="text-sm text-text-secondary">{w.summary}</p>
                  </div>
                </div>

                {/* Action Cluster */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setSelectedWebinar(w)}
                    aria-label="Lihat detail sesi"
                    className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-border-subtle bg-surface hover:bg-bg-soft text-text-secondary hover:text-text-primary transition-colors"
                  >
                    <Info className="w-4 h-4" aria-hidden="true" />
                  </button>

                  {w.status === 'upcoming' ? (
                    <>
                      <motion.button
                        type="button"
                        whileTap={{ scale: 0.96 }}
                        onClick={() => onRegisterWebinar(w.id)}
                        disabled={isRegistered}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full text-sm font-bold shadow-sm transition-colors ${
                          isRegistered
                            ? 'bg-status-success-bg text-status-success-text cursor-default'
                            : 'bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover'
                        }`}
                      >
                        {isRegistered ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Terdaftar</span>
                          </>
                        ) : (
                          <>
                            <UserCheck className="w-4 h-4" aria-hidden="true" />
                            <span>Daftar 1-Klik</span>
                          </>
                        )}
                      </motion.button>

                      <a
                        href={buildGoogleCalendarUrl(w)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle bg-surface hover:bg-bg-soft text-text-primary text-xs sm:text-sm font-semibold transition-colors"
                      >
                        <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                        <span className="hidden sm:inline">Calendar</span>
                      </a>

                      <button
                        type="button"
                        aria-label="Unduh file kalender .ics"
                        title="Unduh file kalender (.ics)"
                        onClick={() => downloadWebinarIcs(w)}
                        className="inline-flex items-center justify-center min-w-[44px] min-h-[44px] rounded-full border border-border-subtle bg-surface hover:bg-bg-soft text-text-primary transition-colors"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </>
                  ) : hasActiveMembership && w.recording_url ? (
                    <motion.a
                      whileTap={{ scale: 0.96 }}
                      href={w.recording_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Tonton Rekaman</span>
                    </motion.a>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={onOpenLogin}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-badge-dark text-on-badge-dark text-sm font-bold hover:opacity-90"
                    >
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Khusus Member Aktif</span>
                    </motion.button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}

      {/* Webinar Detail & Agenda Modal */}
      <AnimatePresence>
        {selectedWebinar && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="webinar-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-sm p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedWebinar(null);
            }}
          >
            <motion.div
              initial={{ y: 28, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              className="w-full sm:max-w-lg rounded-t-3xl sm:rounded-2xl bg-surface border border-border-subtle saas-modal p-6 space-y-5"
            >
              <div className="sm:hidden w-10 h-1 rounded-full bg-border-subtle mx-auto -mt-2 mb-1" />
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1.5">
                  <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                    {selectedWebinar.status === 'upcoming' ? 'Live Workshop' : 'Rekaman Sesi'}
                  </span>
                  <h2
                    id="webinar-detail-title"
                    className="font-display font-extrabold text-xl text-text-primary"
                  >
                    {selectedWebinar.title}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label="Tutup detail webinar"
                  onClick={() => setSelectedWebinar(null)}
                  className="min-w-[44px] min-h-[44px] rounded-full border border-border-subtle inline-flex items-center justify-center hover:bg-bg-soft"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-xl bg-bg-soft/80 border border-border-subtle p-4 space-y-2 text-xs">
                <div className="flex items-center gap-2 text-text-primary font-bold">
                  <Clock className="w-4 h-4 text-accent-stroke" />
                  <span>{formatWibDateParts(selectedWebinar.scheduled_at).fullLabel}</span>
                </div>
                <div className="flex items-center justify-between text-text-secondary">
                  <span>Pemateri: {selectedWebinar.speaker_name}</span>
                  <span className="font-mono font-semibold tabular-nums">
                    Durasi {selectedWebinar.duration_min} menit
                  </span>
                </div>
              </div>

              <p className="text-sm text-text-secondary leading-relaxed">
                {selectedWebinar.summary}
              </p>

              <div className="pt-3 border-t border-border-subtle flex flex-wrap items-center justify-end gap-2">
                {selectedWebinar.status === 'upcoming' ? (
                  <>
                    <button
                      type="button"
                      onClick={() => downloadWebinarIcs(selectedWebinar)}
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle text-xs font-bold hover:bg-bg-soft"
                    >
                      <Download className="w-3.5 h-3.5" />
                      Unduh .ICS
                    </button>
                    <a
                      href={buildGoogleCalendarUrl(selectedWebinar)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle text-xs font-bold hover:bg-bg-soft"
                    >
                      <CalendarPlus className="w-3.5 h-3.5" />
                      Google Calendar
                    </a>
                    <button
                      type="button"
                      disabled={registeredWebinarIds.includes(selectedWebinar.id)}
                      onClick={() => onRegisterWebinar(selectedWebinar.id)}
                      className={`inline-flex items-center gap-1.5 min-h-[44px] px-5 rounded-full text-sm font-bold ${
                        registeredWebinarIds.includes(selectedWebinar.id)
                          ? 'bg-status-success-bg text-status-success-text'
                          : 'bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover'
                      }`}
                    >
                      {registeredWebinarIds.includes(selectedWebinar.id) ? (
                        <>
                          <CheckCircle2 className="w-4 h-4" />
                          Sudah Terdaftar
                        </>
                      ) : (
                        <>
                          <UserCheck className="w-4 h-4" />
                          Daftar 1-Klik
                        </>
                      )}
                    </button>
                  </>
                ) : hasActiveMembership && selectedWebinar.recording_url ? (
                  <a
                    href={selectedWebinar.recording_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold"
                  >
                    <PlayCircle className="w-4 h-4" />
                    Tonton Rekaman
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedWebinar(null);
                      onOpenLogin();
                    }}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-badge-dark text-on-badge-dark text-sm font-bold"
                  >
                    <Lock className="w-4 h-4" />
                    Masuk sebagai Member Aktif
                  </button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
