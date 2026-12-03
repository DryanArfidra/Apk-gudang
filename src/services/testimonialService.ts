import { fetchCsv } from '../utils/csvParser';
import { siteConfig } from '../config/siteConfig';
import type { Testimonial } from '../types';

function parseBool(v: string): boolean {
  return /^(true|1|yes|y)$/i.test((v ?? '').trim());
}

export async function fetchTestimonials(): Promise<Testimonial[]> {
  const rows = await fetchCsv(siteConfig.testimonialSheetUrl);
  const list = rows
    .map((r) => ({
      id: (r['ID'] ?? r['id'] ?? '').trim(),
      code: (r['Code'] ?? r['code'] ?? '').trim(),
      title: (r['Title'] ?? r['title'] ?? '').trim(),
      videoUrl: (r['Video URL'] ?? r['videoUrl'] ?? '').trim(),
      thumbnailUrl: (r['Thumbnail URL'] ?? r['thumbnailUrl'] ?? '').trim() || undefined,
      caption: (r['Caption'] ?? r['caption'] ?? '').trim(),
      date: (r['Date'] ?? r['date'] ?? '').trim() || undefined,
      featured: parseBool(r['Featured'] ?? r['featured'] ?? ''),
    }))
    .filter((t) => t.id && t.code);

  // Newest first (by Date, fallback to numeric id desc)
  list.sort((a, b) => {
    if (a.date && b.date) return b.date.localeCompare(a.date);
    return Number(b.id) - Number(a.id);
  });

  return list;
}