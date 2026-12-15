import React, { useState } from 'react';
import { Calendar, CheckCircle2, Clock, Download, Lock, PlayCircle, User } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { WebinarListItem } from '../types/hub';
import { fetchWebinarsList } from '../lib/supabaseClient';
import { buildGoogleCalendarUrl, downloadWebinarIcs, formatWibDateTime } from '../lib/calendarLinks';

interface WebinarSectionProps {
  registeredWebinarIds: string[];
  hasActiveMembership: boolean;
  onRegisterWebinar: (webinarId: string) => void;
  onOpenLogin: () => void;
}

export const WebinarSection: React.FC<WebinarSectionProps> = ({
  registeredWebinarIds,
  hasActiveMembership,
  onRegisterWebinar,
  onOpenLogin
}) => {
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');

  const { data: webinars = [], isLoading } = useQuery({
    queryKey: ['webinars_list'],
    queryFn: fetchWebinarsList,
    staleTime: 60_000
  });

  const filtered = webinars.filter((w) => w.status === tab);

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <p className="font-display italic text-sm sm:text-base mb-1" style={{ color: 'var(--accent-solid)' }}>
          Belajar langsung bersama praktisi
        </p>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight" style={{ color: 'var(--text-primary)' }}>
          Jadwal Webinar &amp; Arsip Rekaman
        </h2>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 mb-7">
        {[
          { id: 'upcoming', label: 'Jadwal Mendatang' },
          { id: 'completed', label: 'Arsip & Rekaman' }
        ].map((item) => {
          const active = tab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id as 'upcoming' | 'completed')}
              style={
                active
                  ? { backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }
                  : { backgroundColor: 'var(--bg-interactive)', color: 'var(--text-secondary)' }
              }
              className="min-h-[40px] px-4 rounded-full text-xs sm:text-sm font-semibold"
            >
              {item.label}
            </button>
          );
        })}
      </div>

      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          {[0, 1].map((i) => (
            <div key={i} className="h-36 rounded-2xl" style={{ backgroundColor: 'var(--bg-surface)' }} />
          ))}
        </div>
      ) : filtered.length === 0 ? (
        <div
          style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
          className="rounded-2xl border p-10 text-center"
        >
          <p className="text-sm font-bold">Belum ada jadwal webinar di tab ini.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((w: WebinarListItem) => {
            const { dateLabel, timeLabel } = formatWibDateTime(w.scheduled_at);
            const isRegistered = registeredWebinarIds.includes(w.id);

            return (
              <article
                key={w.id}
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                className="rounded-2xl border p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center justify-between gap-5"
              >
                <div className="flex flex-col sm:flex-row sm:items-start gap-4">
                  {/* Date Box */}
                  <div
                    style={{ backgroundColor: 'var(--bg-base)', borderColor: 'var(--border-subtle)' }}
                    className="rounded-xl border px-4 py-3 shrink-0 sm:w-40"
                  >
                    <p className="text-xs font-bold tabular-nums" style={{ color: 'var(--accent-solid)' }}>
                      {dateLabel}
                    </p>
                    <p className="text-sm font-extrabold font-mono-code tabular-nums mt-0.5" style={{ color: 'var(--text-primary)' }}>
                      {timeLabel}
                    </p>
                    <p className="text-[11px] mt-1 inline-flex items-center gap-1" style={{ color: 'var(--text-helper)' }}>
                      <Clock className="w-3 h-3" aria-hidden="true" />
                      {w.duration_min} menit
                    </p>
                  </div>

                  {/* Content */}
                  <div className="space-y-1.5">
                    <h3 className="text-base sm:text-lg font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>
                      {w.title}
                    </h3>
                    <p className="text-xs sm:text-sm max-w-2xl" style={{ color: 'var(--text-secondary)' }}>
                      {w.summary}
                    </p>
                    <p className="text-xs inline-flex items-center gap-1.5 pt-1" style={{ color: 'var(--text-helper)' }}>
                      <User className="w-3.5 h-3.5" aria-hidden="true" />
                      Pemateri: <strong style={{ color: 'var(--text-primary)' }}>{w.speaker_name}</strong>
                    </p>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2 shrink-0 lg:w-52">
                  {w.status === 'upcoming' ? (
                    <>
                      {isRegistered ? (
                        <span
                          style={{ backgroundColor: 'var(--success-soft-bg)', color: 'var(--success-soft-text)' }}
                          className="min-h-[42px] px-4 rounded-full text-xs font-bold inline-flex items-center justify-center gap-1.5"
                        >
                          <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                          Terdaftar
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRegisterWebinar(w.id)}
                          style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
                          className="min-h-[42px] px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:opacity-95"
                        >
                          Daftar 1-Klik
                        </button>
                      )}

                      <div className="flex items-center gap-2">
                        <a
                          href={buildGoogleCalendarUrl(w)}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-primary)' }}
                          className="flex-1 min-h-[40px] px-3 rounded-full border text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-black/5"
                        >
                          <Calendar className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Google Cal</span>
                        </a>
                        <button
                          type="button"
                          aria-label="Unduh file pengingat kalender .ics"
                          onClick={() => downloadWebinarIcs(w)}
                          style={{ borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                          className="min-w-[40px] min-h-[40px] rounded-full border inline-flex items-center justify-center hover:bg-black/5"
                        >
                          <Download className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </>
                  ) : hasActiveMembership && w.recording_url ? (
                    <a
                      href={w.recording_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ backgroundColor: 'var(--accent-solid)', color: 'var(--accent-text-on-solid)' }}
                      className="min-h-[42px] px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      Tonton Rekaman
                    </a>
                  ) : (
                    <button
                      type="button"
                      onClick={onOpenLogin}
                      style={{ backgroundColor: 'var(--bg-interactive)', color: 'var(--text-secondary)' }}
                      className="min-h-[42px] px-4 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                    >
                      <Lock className="w-3.5 h-3.5" aria-hidden="true" />
                      Rekaman (Member)
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
