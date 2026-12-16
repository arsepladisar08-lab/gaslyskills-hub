import { WebinarListItem } from '../types/hub';

function toUtcCompact(isoDate: string, addMinutes = 0): string {
  const date = new Date(new Date(isoDate).getTime() + addMinutes * 60000);
  return date.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
}

export function buildGoogleCalendarUrl(webinar: WebinarListItem): string {
  const start = toUtcCompact(webinar.scheduled_at, 0);
  const end = toUtcCompact(webinar.scheduled_at, webinar.duration_min || 60);
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `[Gaslyskills Webinar] ${webinar.title}`,
    dates: `${start}/${end}`,
    details: `${webinar.summary}\n\nPemateri: ${webinar.speaker_name}\nPortal: Gaslyskills Hub`,
    location: 'Online (Tautan dikirim via Gaslyskills Hub)'
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadWebinarIcs(webinar: WebinarListItem): void {
  const start = toUtcCompact(webinar.scheduled_at, 0);
  const end = toUtcCompact(webinar.scheduled_at, webinar.duration_min || 60);
  const icsContent = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Gaslyskills Hub//Webinar//ID',
    'BEGIN:VEVENT',
    `UID:${webinar.id}@gaslyskills.hub`,
    `DTSTAMP:${toUtcCompact(new Date().toISOString())}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    `SUMMARY:[Gaslyskills Webinar] ${webinar.title}`,
    `DESCRIPTION:${webinar.summary.replace(/\n/g, ' ')}`,
    'LOCATION:Online Webinar',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');

  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = `${webinar.slug}.ics`;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}

export function formatWibDateTime(isoDate: string): { dateLabel: string; timeLabel: string } {
  const d = new Date(isoDate);
  const dateLabel = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Jakarta'
  }).format(d);
  const timeLabel =
    new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Jakarta'
    }).format(d) + ' WIB';
  return { dateLabel, timeLabel };
}

export const downloadIcsFile = downloadWebinarIcs;
