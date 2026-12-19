/**
 * Validasi skema URL dari CMS/Admin agar hanya mengizinkan http: atau https: (S-02).
 * Mencegah skema berbahaya seperti javascript: atau data: pada atribut href.
 */
export function safeHttpUrl(raw?: string | null): string {
  if (!raw) return '#';
  const trimmed = raw.trim();
  if (!trimmed) return '#';
  try {
    const base = typeof window !== 'undefined' ? window.location.origin : 'https://gaslyskills.hub';
    const parsed = new URL(trimmed, base);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:' ? parsed.href : '#';
  } catch {
    return '#';
  }
}
