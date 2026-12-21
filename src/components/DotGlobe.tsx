import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { GlobePin } from '../types/portfolio';

interface DotGlobeProps {
  pins: GlobePin[];
  onSelectPin: (pin: GlobePin) => void;
  onDiscoverClick: () => void;
}

type Polygon = Array<[number, number]>; // [lat, lng]

// Coarse continent polygons tuned for crisp dot-matrix globe silhouettes
const CONTINENT_POLYGONS: Polygon[] = [
  // North America
  [
    [70, -162], [72, -135], [68, -110], [63, -95], [56, -80], [60, -65],
    [52, -55], [45, -62], [40, -72], [32, -80], [25, -80], [29, -85],
    [29, -95], [22, -97], [18, -88], [14, -84], [9, -78], [8, -82],
    [16, -95], [21, -106], [28, -111], [32, -117], [40, -124], [49, -125],
    [58, -136], [60, -150], [56, -162], [62, -166],
  ],
  // Greenland
  [
    [60, -45], [65, -34], [75, -20], [82, -25], [83, -55], [78, -68], [68, -54],
  ],
  // South America
  [
    [11, -74], [9, -62], [4, -52], [0, -49], [-6, -35], [-15, -39],
    [-23, -42], [-34, -53], [-42, -64], [-54, -67], [-55, -72], [-44, -74],
    [-30, -72], [-18, -71], [-5, -81], [3, -78],
  ],
  // Europe (mainland + Iberia + Italy + Balkans)
  [
    [36, -9], [43, -9], [48, -5], [51, 2], [54, 8], [56, 12], [55, 20],
    [60, 26], [66, 26], [70, 28], [68, 40], [54, 42], [46, 38], [44, 28],
    [40, 26], [37, 22], [40, 19], [45, 14], [40, 18], [38, 15], [43, 10],
    [43, 3], [38, 0], [36, -5],
  ],
  // Scandinavia
  [
    [56, 11], [61, 5], [69, 15], [71, 28], [65, 25], [59, 18],
  ],
  // UK & Ireland
  [
    [50, -5], [54, -2], [58, -5], [56, -8], [52, -9], [50, -5],
  ],
  // Africa
  [
    [35, -6], [36, 10], [32, 22], [31, 32], [22, 37], [11, 43], [12, 51],
    [2, 46], [-10, 41], [-24, 35], [-34, 25], [-34, 18], [-22, 14],
    [-10, 13], [4, 9], [5, -5], [14, -17], [24, -16], [32, -9],
  ],
  // Madagascar
  [
    [-12, 49], [-16, 50], [-25, 47], [-25, 44], [-17, 45],
  ],
  // Asia (Russia, Middle East, India, China, SE Asia)
  [
    [41, 28], [46, 40], [66, 40], [72, 68], [73, 110], [70, 148], [66, 178],
    [59, 162], [52, 142], [43, 135], [38, 127], [35, 129], [38, 121],
    [31, 122], [22, 115], [20, 106], [12, 109], [9, 105], [13, 100],
    [2, 103], [8, 98], [16, 97], [22, 91], [15, 81], [8, 77], [19, 72],
    [24, 67], [25, 57], [22, 59], [13, 44], [21, 39], [31, 33], [36, 36],
    [37, 27],
  ],
  // Japan
  [
    [31, 130], [35, 134], [38, 140], [43, 145], [44, 141], [36, 136], [32, 129],
  ],
  // Indonesia / Philippines rough arch
  [
    [6, 95], [-6, 106], [-8, 116], [-6, 120], [1, 118], [5, 115], [0, 103],
  ],
  // Australia
  [
    [-12, 130], [-14, 136], [-11, 142], [-20, 149], [-28, 153], [-38, 148],
    [-36, 137], [-32, 125], [-34, 115], [-23, 113], [-16, 123],
  ],
  // New Zealand
  [
    [-35, 173], [-42, 174], [-46, 167], [-43, 168], [-37, 174],
  ],
];

// Ambient tech hub spikes matching the architectural bristle look in the screenshot
const AMBIENT_HUBS: Array<[number, number, number, boolean]> = [
  [37.7, -122.4, 0.9, true],
  [47.6, -122.3, 0.65, false],
  [34.0, -118.2, 0.72, false],
  [40.7, -74.0, 0.85, false],
  [42.3, -71.0, 0.55, false],
  [30.2, -97.7, 0.48, false],
  [41.8, -87.6, 0.45, false],
  [43.6, -79.3, 0.52, false],
  [19.4, -99.1, 0.36, false],
  [51.5, -0.1, 0.82, false],
  [52.3, 4.9, 0.64, false],
  [52.5, 13.4, 0.78, true],
  [48.8, 2.3, 0.68, false],
  [47.3, 8.5, 0.55, false],
  [59.3, 18.0, 0.5, false],
  [40.4, -3.7, 0.42, false],
  [41.9, 12.5, 0.4, false],
  [55.7, 37.6, 0.38, false],
  [32.0, 34.8, 0.58, false],
  [25.2, 55.3, 0.5, false],
  [19.0, 72.8, 0.7, false],
  [28.6, 77.2, 0.65, false],
  [12.9, 77.5, 0.88, true],
  [17.4, 78.4, 0.54, false],
  [13.0, 80.2, 0.44, false],
  [1.3, 103.8, 0.74, false],
  [22.3, 114.2, 0.6, false],
  [31.2, 121.4, 0.66, false],
  [39.9, 116.4, 0.58, false],
  [37.5, 127.0, 0.6, false],
  [35.6, 139.6, 0.75, false],
  [-33.8, 151.2, 0.58, false],
  [-37.8, 144.9, 0.42, false],
  [-23.5, -46.6, 0.56, false],
  [-34.6, -58.4, 0.4, false],
  [6.5, 3.4, 0.34, false],
  [-33.9, 18.4, 0.36, false],
];

function pointInPolygon(lat: number, lng: number, polygon: Polygon): boolean {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const yi = polygon[i][0];
    const xi = polygon[i][1];
    const yj = polygon[j][0];
    const xj = polygon[j][1];
    const intersect =
      yi > lat !== yj > lat &&
      lng < ((xj - xi) * (lat - yi)) / (yj - yi + 1e-9) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

function isLand(lat: number, lng: number): boolean {
  for (let i = 0; i < CONTINENT_POLYGONS.length; i++) {
    if (pointInPolygon(lat, lng, CONTINENT_POLYGONS[i])) return true;
  }
  return false;
}

function latLngToVec(lat: number, lng: number): [number, number, number] {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  const x = -Math.sin(phi) * Math.cos(theta);
  const y = Math.cos(phi);
  const z = Math.sin(phi) * Math.sin(theta);
  return [x, y, z];
}

function rotatePoint(
  p: [number, number, number],
  rotY: number,
  rotX: number
): [number, number, number] {
  // Y-axis rotation (longitude spin)
  const cosY = Math.cos(rotY);
  const sinY = Math.sin(rotY);
  const x1 = p[0] * cosY + p[2] * sinY;
  const z1 = -p[0] * sinY + p[2] * cosY;
  const y1 = p[1];

  // X-axis tilt
  const cosX = Math.cos(rotX);
  const sinX = Math.sin(rotX);
  const y2 = y1 * cosX - z1 * sinX;
  const z2 = y1 * sinX + z1 * cosX;

  return [x1, y2, z2];
}

interface ProjectedPin {
  pin: GlobePin;
  x: number;
  y: number;
  z: number;
  tipX: number;
  tipY: number;
  visible: boolean;
}

export function DotGlobe({ pins, onSelectPin, onDiscoverClick }: DotGlobeProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const wrapperRef = useRef<HTMLDivElement | null>(null);
  const [selectedPinId, setSelectedPinId] = useState<string | null>(pins[0]?.id ?? null);
  const [hoveredPinId, setHoveredPinId] = useState<string | null>(null);
  const [projectedPins, setProjectedPins] = useState<ProjectedPin[]>([]);

  // Rotation state kept in refs for 60fps Canvas loop without React churn
  const rotYRef = useRef(-1.95); // Starts showing Europe / Africa / Asia / Americas edge like the screenshot
  const rotXRef = useRef(0.32);
  const velYRef = useRef(0);
  const velXRef = useRef(0);
  const isDraggingRef = useRef(false);
  const lastPointerRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const reduceMotionRef = useRef(false);

  // Build deterministic stippled continent dots & subtle ambient spikes once
  const { landDots, ambientSpikes } = useMemo(() => {
    const dots: Array<{ vec: [number, number, number]; density: number }> = [];
    const totalSamples = 5400;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));

    for (let i = 0; i < totalSamples; i++) {
      const y = 1 - (i / (totalSamples - 1)) * 2;
      const radiusAtY = Math.sqrt(1 - y * y);
      const theta = goldenAngle * i;
      const x = Math.cos(theta) * radiusAtY;
      const z = Math.sin(theta) * radiusAtY;

      const lat = 90 - (Math.acos(Math.max(-1, Math.min(1, y))) * 180) / Math.PI;
      const lng = ((Math.atan2(z, -x) * 180) / Math.PI) - 180;
      const normalizedLng = lng < -180 ? lng + 360 : lng > 180 ? lng - 360 : lng;

      if (isLand(lat, normalizedLng)) {
        // Pseudo-random deterministic brightness
        const hash = Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1;
        dots.push({ vec: [x, y, z], density: 0.45 + hash * 0.55 });
      }
    }

    const spikes: Array<{
      base: [number, number, number];
      length: number;
      accent: boolean;
    }> = [];

    AMBIENT_HUBS.forEach(([lat, lng, strength, isAccent], idx) => {
      spikes.push({
        base: latLngToVec(lat, lng),
        length: 0.08 + strength * 0.14,
        accent: isAccent,
      });
      // Add 2–3 tiny neighboring cluster bristles for organic density
      for (let k = 0; k < 3; k++) {
        const s1 = Math.sin((idx + 1) * 7.1 + k * 2.4) * 3.8;
        const s2 = Math.cos((idx + 1) * 5.3 + k * 3.1) * 4.5;
        spikes.push({
          base: latLngToVec(lat + s1, lng + s2),
          length: 0.03 + strength * (0.04 + ((idx + k) % 3) * 0.025),
          accent: k === 0 && isAccent,
        });
      }
    });

    return { landDots: dots, ambientSpikes: spikes };
  }, []);

  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    reduceMotionRef.current = media.matches;
    const handler = (e: MediaQueryListEvent) => {
      reduceMotionRef.current = e.matches;
    };
    media.addEventListener('change', handler);
    return () => media.removeEventListener('change', handler);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    const wrapper = wrapperRef.current;
    if (!canvas || !wrapper) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = 520;
    let height = 520;
    let lastOverlayPush = 0;

    const resize = () => {
      const rect = wrapper.getBoundingClientRect();
      width = Math.max(260, Math.floor(rect.width));
      height = Math.max(280, Math.floor(rect.height));
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(wrapper);

    const draw = (now: number) => {
      if (!isDraggingRef.current) {
        if (!reduceMotionRef.current) {
          rotYRef.current += 0.0022;
        }
        rotYRef.current += velYRef.current;
        rotXRef.current += velXRef.current;
        velYRef.current *= 0.92;
        velXRef.current *= 0.92;
      }

      rotXRef.current = Math.max(-0.85, Math.min(0.85, rotXRef.current));

      const cx = width * 0.5;
      const cy = height * 0.5;
      const radius = Math.min(width, height) * 0.36;

      ctx.clearRect(0, 0, width, height);

      // Subtle atmospheric halo behind sphere
      const halo = ctx.createRadialGradient(cx, cy, radius * 0.68, cx, cy, radius * 1.24);
      halo.addColorStop(0, 'rgba(255, 255, 255, 0.045)');
      halo.addColorStop(0.55, 'rgba(255, 255, 255, 0.015)');
      halo.addColorStop(1, 'rgba(8, 8, 8, 0)');
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, radius * 1.24, 0, Math.PI * 2);
      ctx.fill();

      // Matte obsidian sphere body
      const sphereGrad = ctx.createRadialGradient(
        cx - radius * 0.25,
        cy - radius * 0.3,
        radius * 0.1,
        cx,
        cy,
        radius
      );
      sphereGrad.addColorStop(0, '#191919');
      sphereGrad.addColorStop(0.62, '#101010');
      sphereGrad.addColorStop(1, '#0A0A0A');
      ctx.fillStyle = sphereGrad;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fill();

      // Subtle outer rim outline
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.07)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();

      const rotY = rotYRef.current;
      const rotX = rotXRef.current;

      // Subtle back-side dots first (gives depth & translucency)
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const [x, y, z] = rotatePoint(d.vec, rotY, rotX);
        if (z < -0.1) {
          const sx = cx + x * radius;
          const sy = cy - y * radius;
          ctx.fillStyle = `rgba(180, 180, 185, ${0.06 * d.density})`;
          ctx.fillRect(sx - 0.7, sy - 0.7, 1.4, 1.4);
        }
      }

      // Front-side continent stipple dots
      for (let i = 0; i < landDots.length; i++) {
        const d = landDots[i];
        const [x, y, z] = rotatePoint(d.vec, rotY, rotX);
        if (z >= -0.1) {
          const depth = (z + 0.1) / 1.1;
          const sx = cx + x * radius;
          const sy = cy - y * radius;
          const alpha = (0.2 + depth * 0.52) * d.density;
          const size = 1.15 + depth * 0.85;
          // Crisp warm-silver dot tone echoing the screenshot
          ctx.fillStyle = `rgba(218, 210, 206, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(sx, sy, size * 0.55, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      // Ambient city bristle spikes
      ctx.lineWidth = 1.2;
      for (let i = 0; i < ambientSpikes.length; i++) {
        const sp = ambientSpikes[i];
        const [x, y, z] = rotatePoint(sp.base, rotY, rotX);
        if (z > 0.02) {
          const depth = z;
          const rOuter = radius * (1 + sp.length);
          const x0 = cx + x * radius;
          const y0 = cy - y * radius;
          const x1 = cx + x * rOuter;
          const y1 = cy - y * rOuter;

          ctx.strokeStyle = sp.accent
            ? `rgba(255, 68, 56, ${(0.3 + depth * 0.55).toFixed(3)})`
            : `rgba(210, 205, 200, ${(0.18 + depth * 0.4).toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();
        }
      }

      // Interactive portfolio pins + callout anchors
      const nextProjected: ProjectedPin[] = [];
      for (let i = 0; i < pins.length; i++) {
        const pin = pins[i];
        const baseVec = latLngToVec(pin.lat, pin.lng);
        const [x, y, z] = rotatePoint(baseVec, rotY, rotX);
        const visible = z > 0.14;
        const spikeLen = 0.16 + pin.intensity * 0.24;
        const x0 = cx + x * radius;
        const y0 = cy - y * radius;
        const x1 = cx + x * radius * (1 + spikeLen);
        const y1 = cy - y * radius * (1 + spikeLen);

        if (z > -0.04) {
          const isHighlighted = pin.id === hoveredPinId || pin.id === selectedPinId;
          const lineAlpha = Math.max(0.25, Math.min(1, z + 0.3));
          ctx.strokeStyle = pin.accent || isHighlighted
            ? `rgba(255, 59, 48, ${lineAlpha.toFixed(3)})`
            : `rgba(245, 245, 245, ${(lineAlpha * 0.72).toFixed(3)})`;
          ctx.lineWidth = isHighlighted ? 2.2 : 1.5;
          ctx.beginPath();
          ctx.moveTo(x0, y0);
          ctx.lineTo(x1, y1);
          ctx.stroke();

          // Base dot
          ctx.fillStyle = pin.accent || isHighlighted ? '#FF3B30' : '#F5F5F5';
          ctx.beginPath();
          ctx.arc(x0, y0, isHighlighted ? 4.2 : 3, 0, Math.PI * 2);
          ctx.fill();

          if (isHighlighted) {
            ctx.strokeStyle = 'rgba(255, 59, 48, 0.45)';
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.arc(x0, y0, 8.5, 0, Math.PI * 2);
            ctx.stroke();
          }
        }

        nextProjected.push({
          pin,
          x: x0,
          y: y0,
          z,
          tipX: x1,
          tipY: y1,
          visible,
        });
      }

      // Sync floating DOM callout positions smoothly (~30fps is plenty for DOM labels)
      if (now - lastOverlayPush > 32) {
        lastOverlayPush = now;
        setProjectedPins(nextProjected);
      }

      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [landDots, ambientSpikes, pins, hoveredPinId, selectedPinId]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    isDraggingRef.current = true;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    velYRef.current = 0;
    velXRef.current = 0;
    if (e.pointerType !== 'touch') {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastPointerRef.current.x;
    const dy = e.clientY - lastPointerRef.current.y;
    lastPointerRef.current = { x: e.clientX, y: e.clientY };
    const nextVy = dx * 0.006;
    const nextVx = dy * 0.006;
    rotYRef.current += nextVy;
    rotXRef.current += nextVx;
    velYRef.current = nextVy;
    velXRef.current = nextVx;
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  // Show at most 2 crisp floating callout cards at once to preserve the clean editorial restraint of the screenshot
  const activeCallouts = useMemo(() => {
    const candidates = projectedPins.filter((p) => p.visible);
    if (candidates.length === 0) return [];
    const prioritized = candidates.sort((a, b) => {
      const aScore = (a.pin.id === hoveredPinId ? 10 : 0) + (a.pin.featured ? 4 : 0) + a.z;
      const bScore = (b.pin.id === hoveredPinId ? 10 : 0) + (b.pin.featured ? 4 : 0) + b.z;
      return bScore - aScore;
    });
    return prioritized.slice(0, 2);
  }, [projectedPins, hoveredPinId]);

  return (
    <div className="relative flex h-full min-h-[320px] flex-col items-center justify-center sm:min-h-[420px] lg:min-h-[480px]">
      <div
        ref={wrapperRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="relative h-[300px] w-full max-w-[540px] cursor-grab select-none overflow-hidden touch-pan-y active:cursor-grabbing sm:h-[430px] sm:touch-none lg:h-[470px]"
        aria-label="Interactive 3D dot-matrix globe showing global engineering deployments"
      >
        <canvas ref={canvasRef} className="h-full w-full block" />

        {/* Crisp DOM floating callout cards synced to globe pin coordinates */}
        {activeCallouts.map(({ pin, tipX, tipY, z }) => {
          const wrapperWidth = wrapperRef.current?.clientWidth || 500;
          const wrapperHeight = wrapperRef.current?.clientHeight || 360;
          const placeLeft = tipX > wrapperWidth * 0.52;
          const clampedX = Math.max(12, Math.min(wrapperWidth - 12, Math.round(tipX)));
          const clampedY = Math.max(28, Math.min(wrapperHeight - 28, Math.round(tipY)));
          return (
            <button
              key={pin.id}
              type="button"
              onMouseEnter={() => setHoveredPinId(pin.id)}
              onMouseLeave={() => setHoveredPinId(null)}
              onClick={() => {
                setSelectedPinId(pin.id);
                onSelectPin(pin);
              }}
              style={{
                transform: `translate3d(${clampedX}px, ${clampedY}px, 0) translate(${placeLeft ? '-100%' : '0%'}, -50%)`,
                opacity: Math.max(0.7, Math.min(1, z + 0.55)),
              }}
              className="group absolute left-0 top-0 z-10 flex max-w-[175px] items-center gap-2 border border-white/15 bg-[#0D0D0D]/95 px-2 py-1 text-left backdrop-blur-md transition-colors duration-150 hover:border-white/35 focus-visible:outline-2 focus-visible:outline-[#FF3B30] sm:max-w-none sm:gap-2.5 sm:px-2.5 sm:py-1.5"
            >
              <span
                className={`flex h-5 w-5 shrink-0 items-center justify-center text-[9px] font-mono font-medium sm:h-6 sm:w-6 sm:text-[10px] ${
                  pin.accent
                    ? 'bg-[#FF3B30]/15 text-[#FF3B30] border border-[#FF3B30]/35'
                    : 'bg-white/10 text-white border border-white/15'
                }`}
              >
                {pin.title.slice(0, 2).toUpperCase()}
              </span>
              <span className="min-w-0 pr-0.5 sm:pr-1">
                <span className="block truncate whitespace-nowrap text-[11px] font-semibold leading-tight text-white sm:text-xs">
                  {pin.title}
                </span>
                <span className="block truncate whitespace-nowrap text-[9.5px] leading-tight text-[#9CA3AF] sm:text-[10px]">
                  {pin.subtitle.split('·')[0].trim()}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Quiet bottom helper & link mirroring "Discover members →" */}
      <div className="mt-1 flex w-full max-w-[540px] items-center justify-between px-1 text-xs sm:px-4">
        <span className="font-mono text-[#6B7280]">Drag globe to rotate</span>
        <button
          type="button"
          onClick={onDiscoverClick}
          className="inline-flex items-center gap-1.5 font-medium text-[#E5E7EB] transition-colors hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
        >
          Explore projects
          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}
