import { motion } from 'framer-motion';
import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import {
  CalendarPlus,
  CheckCircle2,
  Download,
  Globe,
  Lock,
  PlayCircle,
  UserCheck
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

function formatWibDateParts(iso: string): { dayLabel: string; timeLabel: string } {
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
  return { dayLabel, timeLabel };
}

export const WebinarSection: React.FC<WebinarSectionProps> = ({
  registeredWebinarIds,
  hasActiveMembership,
  onRegisterWebinar,
  onOpenLogin
}) => {
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');

  const { data, isLoading } = useQuery({
    queryKey: ['webinars-list'],
    queryFn: fetchWebinarsList
  });

  const webinars = (data || []).filter((w) => w.status === tab);

  return (
    <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 lg:pt-8 pb-10">
      {/* Header + Pill Tabs 1:1 Stitch */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div className="flex flex-col gap-1">
          <span className="font-eyebrow italic text-[15px] font-medium text-accent-stroke">
            Sesi praktik langsung &amp; tanya jawab
          </span>
          <div className="flex items-center gap-3">
            <h1 className="font-display font-extrabold text-3xl lg:text-[32px] lg:leading-[38px] tracking-[-0.02em] text-text-primary">
              Webinar Komunitas
            </h1>
            <svg width="48" height="24" viewBox="0 0 64 26" className="w-12 h-6 shrink-0 hidden sm:block" fill="none" aria-hidden="true">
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
          className="inline-flex items-center gap-1 p-1 rounded-full bg-bg-soft self-start sm:self-auto"
        >
          <button
            role="tab"
            type="button"
            aria-selected={tab === 'upcoming'}
            onClick={() => setTab('upcoming')}
            className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors duration-150 ${
              tab === 'upcoming'
                ? 'bg-accent-tangerine text-on-accent-tangerine'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Jadwal Mendatang
          </button>
          <button
            role="tab"
            type="button"
            aria-selected={tab === 'completed'}
            onClick={() => setTab('completed')}
            className={`inline-flex items-center justify-center min-h-[40px] px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-colors duration-150 ${
              tab === 'completed'
                ? 'bg-accent-tangerine text-on-accent-tangerine'
                : 'text-text-secondary hover:text-text-primary'
            }`}
          >
            Arsip &amp; Rekaman
          </button>
        </div>
      </div>

      {isLoading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div key={idx} className="h-36 rounded-2xl border border-border-subtle bg-bg-soft animate-pulse" />
          ))}
        </div>
      ) : webinars.length === 0 ? (
        <div className="rounded-2xl border border-border-subtle bg-bg-soft p-10 text-center">
          <p className="text-sm font-semibold text-text-secondary">
            Belum ada sesi pada tab ini. Pantau terus jadwal terbaru komunitas Gaslyskills.
          </p>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {webinars.map((w: WebinarListItem, idx: number) => {
            const { dayLabel, timeLabel } = formatWibDateParts(w.scheduled_at);
            const isRegistered = registeredWebinarIds.includes(w.id);

            return (
              <motion.article
                key={w.id}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, delay: Math.min(idx * 0.05, 0.25) }}
                whileHover={{ y: -2 }}
                className="bg-surface border border-border-subtle rounded-2xl p-5 lg:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5 hover:border-accent-tangerine/70 hover:shadow-md transition-all duration-200"
              >
                <div className="flex flex-col sm:flex-row sm:items-center gap-5 flex-1">
                  {/* #F4F4F5 WIB Date/Time Block */}
                  <div className="shrink-0 sm:w-36 rounded-xl bg-bg-soft text-on-bg-soft p-3.5 flex flex-col items-start sm:items-center justify-center gap-1">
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
                      <span className="inline-flex items-center px-3 py-0.5 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                        {w.status === 'upcoming' ? 'Live Workshop' : 'Rekaman Sesi'}
                      </span>
                      <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-bg-soft text-text-secondary text-xs font-semibold">
                        <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                        Pemateri: {w.speaker_name}
                      </span>
                    </div>

                    <h2 className="font-display font-bold text-[17px] leading-[23px] text-text-primary">
                      {w.title}
                    </h2>
                    <p className="text-sm text-text-secondary">{w.summary}</p>
                  </div>
                </div>

                {/* Action Cluster */}
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  {w.status === 'upcoming' ? (
                    <>
                      <button
                        type="button"
                        onClick={() => onRegisterWebinar(w.id)}
                        disabled={isRegistered}
                        className={`inline-flex items-center justify-center gap-1.5 min-h-[44px] px-5 rounded-full text-sm font-bold transition-colors ${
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
                      </button>

                      <a
                        href={buildGoogleCalendarUrl(w)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 rounded-full border border-border-subtle bg-surface hover:bg-bg-soft text-text-primary text-sm font-semibold transition-colors"
                      >
                        <CalendarPlus className="w-4 h-4" aria-hidden="true" />
                        <span>Google Calendar</span>
                      </a>

                      <button
                        type="button"
                        aria-label="Unduh file kalender .ics"
                        onClick={() => downloadWebinarIcs(w)}
                        className="inline-flex items-center justify-center w-11 h-11 rounded-full border border-border-subtle bg-surface hover:bg-bg-soft text-text-primary transition-colors"
                      >
                        <Download className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </>
                  ) : hasActiveMembership && w.recording_url ? (
                    <a
                      href={w.recording_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Tonton Rekaman</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenLogin}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-badge-dark text-on-badge-dark text-sm font-bold hover:opacity-90"
                    >
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Khusus Member Aktif</span>
                    </button>
                  )}
                </div>
              </motion.article>
            );
          })}
        </div>
      )}
    </section>
  );
};
