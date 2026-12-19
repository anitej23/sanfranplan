import { useEffect, useLayoutEffect, useMemo } from "react";
import L from "leaflet";
import { AttributionControl, MapContainer, Marker, Polyline, TileLayer, ZoomControl, useMap } from "react-leaflet";
import { ChevronsDownUp, ChevronsUpDown } from "lucide-react";
import type { Day } from "@/data/types";
import { pos, fmtMiles, type LatLng } from "@/lib/geo";
import { routeMiles, stopsOf } from "@/lib/trip-utils";
import { useRoute } from "@/hooks/useRoute";
import { cn } from "@/lib/utils";

// Free CARTO basemaps key (carto.com/basemaps/apikey, 5M requests a month). Can be overridden with VITE_CARTO_KEY.
const KEY = ((import.meta.env.VITE_CARTO_KEY as string | undefined) || "cb1_5sjv_1_dc34e10c58a42a56e7bee6a7").trim();
const LIGHT = `https://basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png?key=${KEY}`;
const DARK = `https://basemaps.cartocdn.com/rastertiles/dark_all/{z}/{x}/{y}{r}.png?key=${KEY}`;
const ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>';

// Leaflet can finish a zoom animation after the map is removed (e.g. leaving the Map tab mid-zoom).
// Skip those late callbacks instead of throwing.
type Guarded = { _mapPane?: HTMLElement; _onZoomTransitionEnd: (...a: unknown[]) => void; _guarded?: boolean };
const proto = L.Map.prototype as unknown as Guarded;
if (!proto._guarded) {
  const orig = proto._onZoomTransitionEnd;
  proto._onZoomTransitionEnd = function (this: Guarded, ...a: unknown[]) {
    if (!this._mapPane) return;
    return orig.apply(this, a);
  };
  proto._guarded = true;
}

function Controller({ points, active, fitKey }: { points: LatLng[]; active: LatLng | null; fitKey: string }) {
  const map = useMap();
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        map.invalidateSize();
        if (points.length > 1) map.fitBounds(points, { padding: [36, 36], animate: false });
        else if (points.length === 1) map.setView(points[0], 12, { animate: false });
        else map.setView([37.7749, -122.4194], 10, { animate: false });
      } catch { /* map gone */ }
    }, 60);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [fitKey]);
  useEffect(() => {
    if (active) {
      try { map.flyTo(active, Math.max(map.getZoom(), 12), { duration: 0.7 }); } catch { /* map gone */ }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [active?.[0], active?.[1]]);
  // Layout cleanup runs before the map is removed, so any running animation stops safely.
  useLayoutEffect(() => () => { try { map.stop(); } catch { /* already removed */ } }, [map]);
  return null;
}

interface Props {
  day: Day;
  dayNumber: number;
  dark: boolean;
  activeId: string | null;
  onSelect: (id: string) => void;
  /** Tailwind height classes for the map box. */
  heightClass: string;
  expanded?: boolean;
  onToggleExpand?: () => void;
}

export function RouteMap({ day, dayNumber, dark, activeId, onSelect, heightClass, expanded, onToggleExpand }: Props) {
  const stops = useMemo(() => stopsOf(day), [day]);
  const points = useMemo(() => stops.map(pos), [stops]);
  const active = stops.find((s) => s.id === activeId);
  const route = useRoute(points);
  const total = route.ok ? route.miles : routeMiles(day);

  const icon = (n: number, on: boolean) =>
    L.divIcon({ className: "", html: `<div class="pin ${on ? "active" : ""}">${n}</div>`, iconSize: [30, 30], iconAnchor: [15, 15] });

  return (
    <div className={cn("relative w-full overflow-hidden rounded-lg border border-border transition-[height] duration-300", heightClass)}>
      <MapContainer center={[37.7749, -122.4194]} zoom={10} scrollWheelZoom={false} className="h-full w-full" zoomControl={false} attributionControl={false}>
        <ZoomControl position="bottomleft" />
        <AttributionControl position="bottomright" prefix={false} />
        <TileLayer key={dark ? "dark" : "light"} url={dark ? DARK : LIGHT} attribution={ATTR} maxZoom={19} />
        {points.length > 1 && route.ok && (
          <Polyline positions={route.line} pathOptions={{ color: dark ? "#ef4444" : "#b91c1c", weight: 4, opacity: 0.9, lineJoin: "round" }} />
        )}
        {points.length > 1 && !route.ok && (
          <Polyline positions={points} pathOptions={{ color: dark ? "#ef4444" : "#b91c1c", weight: 2, dashArray: "4 8", opacity: 0.45 }} />
        )}
        {stops.map((s, i) => (
          <Marker key={s.id} position={pos(s)} icon={icon(i + 1, s.id === activeId)} eventHandlers={{ click: () => onSelect(s.id) }} />
        ))}
        <Controller points={points} active={active ? pos(active) : null} fitKey={`${day.id}-${heightClass}`} />
      </MapContainer>

      <div className="pointer-events-none absolute left-2 top-2 z-[500] max-w-[70%] truncate rounded-full border border-border bg-card/95 px-3 py-1 text-xs font-medium shadow">
        {stops.length ? `Day ${dayNumber} Map • ${route.ok ? "" : "~"}${fmtMiles(total)} total${route.loading ? " …" : ""}` : `Day ${dayNumber} • no pinned stops`}
      </div>
      {onToggleExpand && (
        <button
          onClick={onToggleExpand}
          className="absolute right-2 top-2 z-[500] flex h-9 items-center gap-1 rounded-full border border-border bg-card/95 px-3 text-xs font-medium shadow"
        >
          {expanded ? <ChevronsDownUp className="h-3.5 w-3.5" /> : <ChevronsUpDown className="h-3.5 w-3.5" />}
          {expanded ? "Collapse Map" : "Expand Map"}
        </button>
      )}
    </div>
  );
}
