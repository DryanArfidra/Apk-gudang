
import { fetchCsv } from '../utils/csvParser';
import { siteConfig } from '../config/siteConfig';
import type {
  ContainerGroup,
  ContainerStock,
  StockStatus,
} from '../types';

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

  const statusMap = new Map<string, StockStatus>();

  for (const row of rows) {
    const name = (
      row['Container'] ?? row['container'] ?? ''
    ).trim();

    const rawStatus = (
      row['Status'] ?? row['status'] ?? ''
    ).trim().toUpperCase();

    if (name && !statusMap.has(name)) {
      statusMap.set(
        name,
        rawStatus === 'INCOMING' ? 'INCOMING' : 'READY'
      );
    }
  }

  const map = new Map<string, ContainerStock[]>();

  for (const item of items) {
    if (!map.has(item.containerName)) {
      map.set(item.containerName, []);
    }

    map.get(item.containerName)!.push(item);
  }

  return Array.from(map.entries())
    .map(([name, its]) => {
      const sortedItems = [...its].sort((a, b) => b.qty - a.qty);

      return {
        name,
        items: sortedItems,
        totalQty: sortedItems.reduce((sum, item) => sum + item.qty, 0),
        status: statusMap.get(name) ?? 'READY',
      };
    })
    .sort((a, b) => b.totalQty - a.totalQty);
}

export async function fetchStock(): Promise<ContainerGroup[]> {
  const rows = await fetchCsv(siteConfig.stockSheetUrl);
  return groupStock(rows);
}
