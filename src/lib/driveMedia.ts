/**
 * Helper normalisasi URL Google Drive & konversi file gambar ke Base64
 * agar gambar dari Google Drive selalu tampil stabil di frontend (<img>)
 * tanpa terkena blokir ORB/kuota endpoint drive.google.com/uc.
 */

export function extractGoogleDriveId(input: string): string | null {
  const str = input.trim();
  if (!str) return null;

  const fileMatch = str.match(/\/file\/d\/([a-zA-Z0-9_-]{10,})/);
  if (fileMatch) return fileMatch[1];

  const lh3Match = str.match(/lh3\.googleusercontent\.com\/d\/([a-zA-Z0-9_-]{10,})/);
  if (lh3Match) return lh3Match[1];

  const queryMatch = str.match(/[?&]id=([a-zA-Z0-9_-]{10,})/);
  if (queryMatch) return queryMatch[1];

  return null;
}

export function normalizeGDriveImageUrl(input: string, width = 1600): string {
  const str = input.trim();
  if (!str) return '';
  const id = extractGoogleDriveId(str);
  if (id) {
    return `https://lh3.googleusercontent.com/d/${id}=w${width}`;
  }
  return str;
}

export function slugifyMediaSlot(name: string): string {
  return (
    name
      .replace(/\.[^/.]+$/, '')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '_')
      .replace(/^_+|_+$/g, '') || `media_${Date.now()}`
  );
}

export async function readImageFileAsBase64(
  file: File,
  maxBytes = 5 * 1024 * 1024
): Promise<{ base64Data: string; mimeType: string; fileName: string; previewDataUrl: string }> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Hanya file gambar (JPG, PNG, WebP, SVG) yang didukung.');
  }
  if (file.size > maxBytes) {
    throw new Error('Ukuran gambar melebihi batas 5 MB. Kompres terlebih dahulu sebelum upload.');
  }

  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = String(reader.result || '');
      const base64Data = dataUrl.replace(/^data:[^;]+;base64,/, '');
      resolve({
        base64Data,
        mimeType: file.type || 'image/jpeg',
        fileName: file.name,
        previewDataUrl: dataUrl
      });
    };
    reader.onerror = () => reject(new Error('Gagal membaca file gambar.'));
    reader.readAsDataURL(file);
  });
}
