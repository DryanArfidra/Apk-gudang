import { fetchCsv } from '../utils/csvParser';
import { siteConfig } from '../config/siteConfig';
import type { ContainerGroup, ContainerStock } from '../types';

/** Parse all rows from WEB STOCK and group by container. */
function groupStock(rows: Record<string, string>[]): ContainerGroup[] {
  const items: ContainerStock[] = rows
    .map((r) => ({
      containerName: (r['Container'] ?? r['container'] ?? '').trim(),
      code: (r['Code'] ?? r['code'] ?? '').trim(),
      description: (r['Description'] ?? r['description'] ?? '').trim(),
      qty: Number(r['Qty'] ?? r['qty'] ?? 0) || 0,
    }))
    .filter((s) => s.containerName && s.code);

  const map = new Map<string, ContainerStock[]>();
  for (const s of items) {
    if (!map.has(s.containerName)) map.set(s.containerName, []);
    map.get(s.containerName)!.push(s);
  }

  return Array.from(map.entries())
    .map(([name, its]) => ({
      name,
      items: its,
      totalQty: its.reduce((sum, x) => sum + x.qty, 0),
    }))
    // Natural sort "Kontainer 01" < "Kontainer 02" < ...
    .sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
}

export async function fetchStock(): Promise<ContainerGroup[]> {
  const rows = await fetchCsv(siteConfig.stockSheetUrl);
  return groupStock(rows);
}