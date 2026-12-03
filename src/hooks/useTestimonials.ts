import { useCallback, useEffect, useState } from 'react';
import { fetchTestimonials } from '../services/testimonialService';
import type { Testimonial } from '../types';

export function useTestimonials() {
  const [data, setData] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setData(await fetchTestimonials());
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Gagal memuat testimoni.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => { load(); }, [load]);

  return { data, loading, error, refresh: load };
}