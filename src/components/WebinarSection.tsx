import { safeHttpUrl } from '../lib/safeUrl';
import { MEMBER_JOIN_URL } from '../lib/defaultSiteConfig';
import React, { useRef, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import {
  ArrowLeft,
  CalendarPlus,
  Check,
  CheckCircle2,
  Clock,
  Download,
  ExternalLink,
  Film,
  Globe,
  Info,
  Lock,
  PlayCircle,
  Radio,
  Share2,
  UserCheck,
  Video,
  X
} from 'lucide-react';
import { fetchWebinarsList } from '../lib/supabaseClient';
import { buildGoogleCalendarUrl, downloadWebinarIcs } from '../lib/calendarLinks';
import { WebinarListItem } from '../types/hub';
import { useSwipeToClose } from '../lib/useSwipeToClose';
import { useModalA11y } from '../lib/useModalA11y';

interface WebinarSectionProps {
  registeredWebinarIds: string[];
  isLoggedIn?: boolean;
  hasActiveMembership: boolean;
  onRegisterWebinar: (webinarId: string) => void;
  onOpenLogin: () => void;
  initialWebinarSlug?: string | null;
  onClearInitialWebinarSlug?: () => void;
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

type ResolvedPlayer =
  | { kind: 'iframe'; src: string; provider: string }
  | { kind: 'video'; src: string; provider: string }
  | { kind: 'external'; src: string; provider: string; isPlaceholder: boolean };

function resolveRecordingPlayer(rawUrl?: string | null): ResolvedPlayer {
  const url = String(rawUrl || '').trim();
  if (!url) {
    return { kind: 'external', src: '', provider: 'Arsip', isPlaceholder: true };
  }

  // YouTube (watch?v=, youtu.be/, embed/)
  const ytMatch = url.match(
    /(?:youtube\.com\/(?:watch\?v=|embed\/|live\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  );
  if (ytMatch) {
    return {
      kind: 'iframe',
      src: `https://www.youtube-nocookie.com/embed/${ytMatch[1]}?rel=0`,
      provider: 'YouTube'
    };
  }

  // Google Drive Video (/file/d/<ID>/view -> /preview)
  const gdMatch = url.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (gdMatch) {
    return {
      kind: 'iframe',
      src: `https://drive.google.com/file/d/${gdMatch[1]}/preview`,
      provider: 'Google Drive'
    };
  }

  // Vimeo
  const vimeoMatch = url.match(/vimeo\.com\/(?:video\/)?(\d+)/);
  if (vimeoMatch) {
    return {
      kind: 'iframe',
      src: `https://player.vimeo.com/video/${vimeoMatch[1]}`,
      provider: 'Vimeo'
    };
  }

  // Direct MP4 / WebM
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url)) {
    return { kind: 'video', src: url, provider: 'Direct Video' };
  }

  const isPlaceholder = /example\.com/i.test(url);
  return { kind: 'external', src: url, provider: 'Tautan Eksternal', isPlaceholder };
}

export const WebinarSection: React.FC<WebinarSectionProps> = ({
  registeredWebinarIds,
  isLoggedIn = false,
  hasActiveMembership,
  onRegisterWebinar,
  onOpenLogin,
  initialWebinarSlug,
  onClearInitialWebinarSlug
}) => {
  const [tab, setTab] = useState<'upcoming' | 'completed'>('upcoming');
  const [selectedWebinar, setSelectedWebinar] = useState<WebinarListItem | null>(null);
  const [watchingWebinar, setWatchingWebinar] = useState<WebinarListItem | null>(null);
  const [copiedShare, setCopiedShare] = useState(false);
  const detailModalRef = useRef<HTMLDivElement | null>(null);
  const detailSwipe = useSwipeToClose({ onClose: () => setSelectedWebinar(null) });
  useModalA11y(Boolean(selectedWebinar), detailModalRef, () => setSelectedWebinar(null));

  const { data, isLoading } = useQuery({
    queryKey: ['webinars-list'],
    queryFn: fetchWebinarsList
  });

  const allWebinars = data || [];

  useEffect(() => {
    if (!initialWebinarSlug || allWebinars.length === 0) return;
    const found = allWebinars.find((w) => w.slug === initialWebinarSlug);
    if (found) {
      setTab(found.status);
      if (found.status === 'completed') {
        setWatchingWebinar(found);
      } else {
        setSelectedWebinar(found);
      }
      onClearInitialWebinarSlug?.();
    }
  }, [allWebinars, initialWebinarSlug, onClearInitialWebinarSlug]);

  useEffect(() => {
    if (!selectedWebinar) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedWebinar(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedWebinar]);

  const upcomingCount = allWebinars.filter((w) => w.status === 'upcoming').length;
  const completedCount = allWebinars.filter((w) => w.status === 'completed').length;
  const completedWebinars = allWebinars.filter((w) => w.status === 'completed');
  const webinars = allWebinars.filter((w) => w.status === tab);

  function openRecordingViewer(w: WebinarListItem) {
    setSelectedWebinar(null);
    setWatchingWebinar(w);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function handleCopySessionUrl() {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedShare(true);
      setTimeout(() => setCopiedShare(false), 1800);
    } catch {
      setCopiedShare(false);
    }
  }

  // =========================================================================
  // HALAMAN KHUSUS PEMUTAR & PRATINJAU REKAMAN WEBINAR
  // =========================================================================
  if (watchingWebinar) {
    const { fullLabel } = formatWibDateParts(watchingWebinar.scheduled_at);
    const player = resolveRecordingPlayer(watchingWebinar.recording_url);
    const canWatch = hasActiveMembership;

    return (
      <section className="max-w-6xl mx-auto px-4 lg:px-6 pt-6 pb-12 space-y-6">
        {/* Top Bar Navigasi Ruang Tonton */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <motion.button
            type="button"
            whileHover={{ x: -2 }}
            whileTap={{ scale: 0.96 }}
            onClick={() => setWatchingWebinar(null)}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-full bg-surface border border-border-subtle text-xs sm:text-sm font-bold text-text-secondary hover:text-text-primary shadow-sm transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            <span>Kembali ke Webinar</span>
          </motion.button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => void handleCopySessionUrl()}
              className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-surface border border-border-subtle text-xs font-bold text-text-secondary hover:text-text-primary transition-colors"
            >
              {copiedShare ? (
                <>
                  <Check className="w-3.5 h-3.5 text-status-success-text" aria-hidden="true" />
                  <span className="text-status-success-text">Tautan Tersalin</span>
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Bagikan Sesi</span>
                </>
              )}
            </button>
            {canWatch && watchingWebinar.recording_url && !(player.kind === 'external' && player.isPlaceholder) && (
              <a
                href={safeHttpUrl(watchingWebinar.recording_url)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 rounded-full bg-bg-soft border border-border-subtle text-xs font-bold text-text-primary hover:bg-accent-cream transition-colors"
              >
                <span>Buka Sumber</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Main Cinema Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* 16:9 Video Stage */}
            <div className="rounded-2xl border border-border-subtle bg-badge-dark text-on-badge-dark overflow-hidden shadow-lg">
              {!canWatch ? (
                <div className="aspect-video flex flex-col items-center justify-center p-6 sm:p-10 text-center space-y-4 bg-gradient-to-br from-[#272B3A] via-[#1F222E] to-[#313649]">
                  <span className="w-14 h-14 rounded-2xl bg-white/10 border border-white/15 inline-flex items-center justify-center">
                    <Lock className="w-6 h-6 text-accent-tangerine" aria-hidden="true" />
                  </span>
                  <div className="space-y-1.5 max-w-md">
                    <h2 className="font-display font-extrabold text-xl text-white">
                      Rekaman Khusus Member Aktif
                    </h2>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                      Masuk dengan akun Member Aktif Gaslyskills untuk memutar rekaman penuh sesi
                      ini beserta catatan praktik.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-2.5">
                    {isLoggedIn ? (
                      <a
                        href={MEMBER_JOIN_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                      >
                        <span>Aktifkan Member</span>
                        <ExternalLink className="w-4 h-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenLogin}
                        className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm transition-colors"
                      >
                        <span>Masuk dengan Google</span>
                      </button>
                    )}
                  </div>
                </div>
              ) : player.kind === 'iframe' ? (
                <div className="aspect-video w-full bg-black">
                  <iframe
                    src={player.src}
                    title={watchingWebinar.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen"
                    allowFullScreen
                  />
                </div>
              ) : player.kind === 'video' ? (
                <div className="aspect-video w-full bg-black">
                  <video
                    src={player.src}
                    controls
                    playsInline
                    className="w-full h-full"
                  />
                </div>
              ) : (
                <div className="aspect-video flex flex-col items-center justify-center p-6 sm:p-10 text-center space-y-4 bg-gradient-to-br from-[#272B3A] via-[#1F222E] to-[#313649]">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-[11px] font-mono font-bold text-accent-tangerine">
                    <Film className="w-3.5 h-3.5" aria-hidden="true" />
                    PRATINJAU RUANG REKAMAN
                  </span>
                  <div className="w-16 h-16 rounded-full bg-accent-tangerine/20 border border-accent-tangerine/40 flex items-center justify-center">
                    <PlayCircle className="w-9 h-9 text-accent-tangerine" aria-hidden="true" />
                  </div>
                  <div className="space-y-1.5 max-w-lg">
                    <h2 className="font-display font-extrabold text-lg sm:text-xl text-white">
                      {watchingWebinar.title}
                    </h2>
                    <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
                      {player.isPlaceholder
                        ? 'Tautan video rekaman belum diisi URL YouTube, Google Drive Video, atau MP4 di CMS_WEBINAR. Tempel link YouTube / GDrive pada kolom recording_url agar video langsung terputar di player ini.'
                        : 'Video sesi ini di-host pada portal eksternal yang tidak mengizinkan embed iframe. Klik tombol di bawah untuk memutarnya di tab baru.'}
                    </p>
                  </div>
                  {!player.isPlaceholder && player.src && (
                    <a
                      href={player.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 min-h-[44px] px-6 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Putar Rekaman di Tab Baru</span>
                      <ExternalLink className="w-4 h-4" aria-hidden="true" />
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Detail & Ringkasan Sesi */}
            <article className="rounded-2xl border border-border-subtle bg-surface p-6 space-y-4 saas-card">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-accent-cream text-on-accent-cream text-xs font-bold">
                  <Video className="w-3.5 h-3.5" aria-hidden="true" />
                  Arsip Rekaman Sesi
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-bg-soft text-text-secondary text-xs font-semibold">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  Pemateri: {watchingWebinar.speaker_name}
                </span>
                <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-text-helper tabular-nums">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {watchingWebinar.duration_min} menit
                </span>
              </div>

              <h1 className="font-display font-extrabold text-2xl text-text-primary leading-snug">
                {watchingWebinar.title}
              </h1>

              <p className="text-xs font-mono text-text-helper">{fullLabel}</p>

              <p className="text-sm text-text-secondary leading-relaxed">
                {watchingWebinar.summary}
              </p>

              <div className="pt-3 border-t border-border-subtle">
                <h2 className="font-display font-bold text-sm text-text-primary mb-2">
                  Poin Pembahasan Sesi
                </h2>
                <ul className="space-y-1.5 text-xs sm:text-sm text-text-secondary">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-status-success-text shrink-0 mt-0.5" />
                    <span>Bedah arsitektur langsung dari studi kasus nyata komunitas Gaslyskills.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-status-success-text shrink-0 mt-0.5" />
                    <span>Tips implementasi aman, performa cepat, dan pencegahan konflik data.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-status-success-text shrink-0 mt-0.5" />
                    <span>Mendukung embed langsung dari YouTube, Google Drive Video, Vimeo, maupun MP4.</span>
                  </li>
                </ul>
              </div>
            </article>
          </div>

          {/* Sidebar Daftar Arsip Rekaman Lainnya */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-2xl border border-border-subtle bg-surface p-5 space-y-4 saas-card">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-sm text-text-primary">
                Arsip Rekaman ({completedWebinars.length})
              </h2>
              <span className="font-mono text-[11px] font-semibold text-text-helper">
                {player.provider}
              </span>
            </div>

            <div className="flex flex-col gap-2.5">
              {completedWebinars.map((item) => {
                const isCurrent = item.id === watchingWebinar.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => openRecordingViewer(item)}
                    className={`text-left p-3 rounded-xl border transition-colors ${
                      isCurrent
                        ? 'bg-accent-cream/60 border-accent-tangerine text-text-primary'
                        : 'bg-bg-soft/60 border-border-subtle/70 hover:bg-bg-soft text-text-secondary hover:text-text-primary'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-bold text-accent-stroke">
                        {isCurrent ? 'Sedang Diputar' : 'Rekaman Sesi'}
                      </span>
                      <span className="font-mono text-[10px] text-text-helper tabular-nums">
                        {item.duration_min} mnt
                      </span>
                    </div>
                    <p className="font-display font-bold text-xs sm:text-sm text-text-primary line-clamp-2">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-text-helper mt-1">{item.speaker_name}</p>
                  </button>
                );
              })}
            </div>
          </aside>
        </div>
      </section>
    );
  }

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
                        <Radio className="w-3 h-3" aria-hidden="true" />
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
                      onClick={() =>
                        w.status === 'completed' ? openRecordingViewer(w) : setSelectedWebinar(w)
                      }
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
                        aria-label={`Tambah ke Google Calendar: ${w.title}`}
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
                  ) : hasActiveMembership ? (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => openRecordingViewer(w)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm"
                    >
                      <PlayCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Tonton Rekaman</span>
                    </motion.button>
                  ) : (
                    <motion.button
                      type="button"
                      whileTap={{ scale: 0.96 }}
                      onClick={() => openRecordingViewer(w)}
                      className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-badge-dark text-on-badge-dark text-sm font-bold hover:opacity-90"
                    >
                      <Lock className="w-4 h-4" aria-hidden="true" />
                      <span>Pratinjau Rekaman</span>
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
            ref={detailModalRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="webinar-detail-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/60 p-0 sm:p-4"
            onClick={(e) => {
              if (e.target === e.currentTarget) setSelectedWebinar(null);
            }}
          >
            <motion.div
              initial={{ y: 28, opacity: 0, scale: 0.96 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 20, opacity: 0, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32 }}
              {...detailSwipe.swipeHandlers}
              style={detailSwipe.swipeStyle}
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
                      aria-label={`Tambah ke Google Calendar: ${selectedWebinar.title}`}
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
                ) : (
                  <button
                    type="button"
                    onClick={() => openRecordingViewer(selectedWebinar)}
                    className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-full bg-accent-tangerine text-on-accent-tangerine hover:bg-accent-tangerine-hover text-sm font-bold shadow-sm"
                  >
                    <PlayCircle className="w-4 h-4" />
                    <span>{hasActiveMembership ? 'Buka Ruang Tonton' : 'Pratinjau Rekaman'}</span>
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
