import { useCallback, useEffect, useState } from 'react';
import { fetchStock } from '../services/stockService';
import { siteConfig } from '../config/siteConfig';
import type { ContainerGroup } from '../types';

export function useStock() {
  const [data, setData] = useState<ContainerGroup[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [lastUpdated, setLastUpdated] = useState<Date | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const groups = await fetchStock();
      setData(groups);
      setLastUpdated(new Date());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat stock.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
    const id = setInterval(load, siteConfig.refreshIntervalMs);
    return () => clearInterval(id);
  }, [load]);

  return { data, loading, error, lastUpdated, refresh: load };
}