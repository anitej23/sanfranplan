import { useEffect, useState } from "react";
import type { LatLng } from "@/lib/geo";

export interface RouteResult {
  /** Road-following line. Empty until loaded or if routing failed. */
  line: LatLng[];
  miles: number;
  ok: boolean;
}

const mem = new Map<string, RouteResult>();
const NONE: RouteResult = { line: [], miles: 0, ok: false };

const keyOf = (pts: LatLng[]) => pts.map((p) => `${p[0].toFixed(4)},${p[1].toFixed(4)}`).join(";");

/** Fetches a driving route along real roads (OSRM public router) and caches it on the phone. */
export function useRoute(points: LatLng[]): RouteResult & { loading: boolean } {
  const key = keyOf(points);
  const [res, setRes] = useState<RouteResult>(() => mem.get(key) ?? NONE);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (points.length < 2) { setRes(NONE); return; }
    const hit = mem.get(key);
    if (hit) { setRes(hit); return; }
    try {
      const raw = localStorage.getItem("sf-route:" + key);
      if (raw) { const r = JSON.parse(raw) as RouteResult; mem.set(key, r); setRes(r); return; }
    } catch { /* ignore */ }

    setRes(NONE);
    const ctl = new AbortController();
    setLoading(true);
    const coords = points.map((p) => `${p[1]},${p[0]}`).join(";");
    fetch(`https://router.project-osrm.org/route/v1/driving/${coords}?overview=full&geometries=geojson`, { signal: ctl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(String(r.status)))))
      .then((j) => {
        const route = j?.routes?.[0];
        if (!route) throw new Error("no route");
        const out: RouteResult = {
          line: (route.geometry.coordinates as [number, number][]).map(([lng, lat]) => [lat, lng] as LatLng),
          miles: route.distance / 1609.344,
          ok: true,
        };
        mem.set(key, out);
        try { localStorage.setItem("sf-route:" + key, JSON.stringify(out)); } catch { /* storage full */ }
        setRes(out);
      })
      .catch(() => { /* keep the straight-line fallback */ })
      .finally(() => setLoading(false));
    return () => ctl.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return { ...res, loading };
}
