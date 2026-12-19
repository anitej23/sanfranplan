import type { Stop } from "@/data/types";

export type LatLng = [number, number];

/** Straight-line distance in miles. */
export function miles(a: LatLng, b: LatLng): number {
  const R = 3958.8;
  const rad = (d: number) => (d * Math.PI) / 180;
  const dLat = rad(b[0] - a[0]);
  const dLng = rad(b[1] - a[1]);
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(rad(a[0])) * Math.cos(rad(b[0])) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}

/** Roads are longer than straight lines, so scale up. These are estimates. */
export const ROAD_FACTOR = 1.25;

export const roadMiles = (a: LatLng, b: LatLng) => miles(a, b) * ROAD_FACTOR;

export const fmtMiles = (m: number) => (m < 10 ? m.toFixed(1) : Math.round(m).toString()) + " mi";

export const pos = (s: Stop): LatLng => [s.lat, s.lng];

export const googleDirections = (s: Stop) =>
  `https://www.google.com/maps/dir/?api=1&destination=${s.lat},${s.lng}&destination_place_id=&travelmode=driving`;

export const appleDirections = (s: Stop) =>
  `https://maps.apple.com/?daddr=${s.lat},${s.lng}&q=${encodeURIComponent(s.title)}`;

const isApple = () =>
  typeof navigator !== "undefined" && /iPad|iPhone|iPod|Macintosh/.test(navigator.userAgent) && "ontouchend" in document;

export const directionsUrl = (s: Stop) => (isApple() ? appleDirections(s) : googleDirections(s));
