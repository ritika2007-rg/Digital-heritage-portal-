import { useEffect, useRef, useState } from 'react';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import {
  ExternalLink,
  Layers,
  MapPin,
  Minus,
  Navigation,
  Plus,
  RotateCcw,
} from 'lucide-react';
import { HERITAGE_SITES } from '../data/heritageData';
import { HeritageSite, ModelKey } from '../types';

interface HeritageMapSectionProps {
  selectedSiteId: ModelKey;
  onSelectSite: (id: ModelKey) => void;
  mapOverride?: {
    label: string;
    lat: number;
    lng: number;
    address: string;
  } | null;
  onClearOverride?: () => void;
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function createHeritageIcon(fill: string, isActive: boolean): L.DivIcon {
  const size = isActive ? 36 : 28;
  const svg = `
    <svg width="${size}" height="${Math.round(size * 1.28)}" viewBox="0 0 32 41" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <path d="M16 1C7.716 1 1 7.716 1 16C1 26.8 16 40 16 40C16 40 31 26.8 31 16C31 7.716 24.284 1 16 1Z" fill="${fill}" stroke="#D4B062" stroke-width="2.2"/>
      <circle cx="16" cy="15.5" r="5.5" fill="#F7F4EE"/>
    </svg>
  `;
  return L.divIcon({
    html: svg,
    className: 'dhp-leaflet-pin',
    iconSize: [size, Math.round(size * 1.28)],
    iconAnchor: [size / 2, Math.round(size * 1.28)],
    popupAnchor: [0, -Math.round(size * 1.12)],
  });
}

const TILE_LAYERS = {
  roadmap: {
    url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a> contributors',
    maxZoom: 19,
  },
  hybrid: {
    url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
    attribution: 'Imagery &copy; Esri, Maxar, Earthstar Geographics',
    maxZoom: 18,
  },
};

export function HeritageMapSection({
  selectedSiteId,
  onSelectSite,
  mapOverride,
  onClearOverride,
}: HeritageMapSectionProps) {
  const selectedSite: HeritageSite =
    HERITAGE_SITES.find((s) => s.id === selectedSiteId) || HERITAGE_SITES[0];

  const [zoom, setZoom] = useState(14);
  const [mapTypeId, setMapTypeId] = useState<'roadmap' | 'hybrid'>('roadmap');
  const [viewMode, setViewMode] = useState<'interactive' | 'embed'>('interactive');
  const [tileNotice, setTileNotice] = useState(false);

  const mapContainerRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const tileLayerRef = useRef<L.TileLayer | null>(null);
  const markersGroupRef = useRef<L.LayerGroup | null>(null);
  const callbacksRef = useRef({ onSelectSite, onClearOverride });
  const prevIdRef = useRef<string>(selectedSiteId);

  callbacksRef.current = { onSelectSite, onClearOverride };

  const activePoint = mapOverride
    ? {
        lat: mapOverride.lat,
        lng: mapOverride.lng,
        title: mapOverride.label,
        subtitle: mapOverride.address,
      }
    : {
        lat: selectedSite.coordinates.lat,
        lng: selectedSite.coordinates.lng,
        title: selectedSite.name,
        subtitle: `${selectedSite.district}, ${selectedSite.state}`,
      };

  // Keyless Google Maps search and directions URLs
  const googleMapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    `${activePoint.lat},${activePoint.lng}`
  )}`;
  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    `${activePoint.lat},${activePoint.lng}`
  )}`;

  // Keyless OpenStreetMap embed URL
  const delta = Math.max(0.004, 0.36 / Math.pow(2, zoom - 9));
  const osmEmbedUrl = `https://www.openstreetmap.org/export/embed.html?bbox=${(
    activePoint.lng - delta
  ).toFixed(5)}%2C${(activePoint.lat - delta * 0.7).toFixed(5)}%2C${(
    activePoint.lng + delta
  ).toFixed(5)}%2C${(activePoint.lat + delta * 0.7).toFixed(5)}&layer=${
    mapTypeId === 'hybrid' ? 'mapnik' : 'mapnik'
  }&marker=${activePoint.lat.toFixed(5)}%2C${activePoint.lng.toFixed(5)}`;

  // Initialize Leaflet interactive map (no API key required)
  useEffect(() => {
    if (viewMode !== 'interactive' || !mapContainerRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center: [activePoint.lat, activePoint.lng],
      zoom,
      zoomControl: false,
      scrollWheelZoom: true,
    });

    const layerCfg = TILE_LAYERS[mapTypeId];
    const baseLayer = L.tileLayer(layerCfg.url, {
      attribution: layerCfg.attribution,
      maxZoom: layerCfg.maxZoom,
    }).addTo(map);

    baseLayer.on('tileerror', () => setTileNotice(true));
    baseLayer.on('tileload', () => setTileNotice(false));

    const markersGroup = L.layerGroup().addTo(map);

    map.on('zoomend', () => {
      setZoom(map.getZoom());
    });

    mapRef.current = map;
    tileLayerRef.current = baseLayer;
    markersGroupRef.current = markersGroup;

    // Ensure proper dimensions if revealed after layout shift
    const resizeTimer = window.setTimeout(() => map.invalidateSize(), 120);

    return () => {
      window.clearTimeout(resizeTimer);
      map.remove();
      mapRef.current = null;
      tileLayerRef.current = null;
      markersGroupRef.current = null;
    };
    // Only recreate Leaflet instance when switching back into interactive view
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode]);

  // Swap street / satellite tile layer
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (tileLayerRef.current) {
      map.removeLayer(tileLayerRef.current);
    }
    const cfg = TILE_LAYERS[mapTypeId];
    const nextLayer = L.tileLayer(cfg.url, {
      attribution: cfg.attribution,
      maxZoom: cfg.maxZoom,
    }).addTo(map);
    nextLayer.on('tileerror', () => setTileNotice(true));
    nextLayer.on('tileload', () => setTileNotice(false));
    tileLayerRef.current = nextLayer;
  }, [mapTypeId]);

  // Render heritage site markers and optional event venue marker
  useEffect(() => {
    const map = mapRef.current;
    const group = markersGroupRef.current;
    if (!map || !group) return;

    group.clearLayers();

    let popupMarker: L.Marker | null = null;

    HERITAGE_SITES.forEach((site) => {
      const isActive = !mapOverride && site.id === selectedSiteId;
      const marker = L.marker([site.coordinates.lat, site.coordinates.lng], {
        icon: createHeritageIcon(isActive ? '#6E2428' : '#0E1B2E', isActive),
        title: site.name,
        zIndexOffset: isActive ? 500 : 0,
      });

      const popupContent = `
        <div style="min-width:190px;font-family:'Plus Jakarta Sans',sans-serif;color:#0E1B2E;">
          <p style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:17px;font-weight:600;line-height:1.2;">${escapeHtml(site.name)}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#434D5B;">${escapeHtml(site.district)}, ${escapeHtml(site.state)}</p>
          <p style="margin:4px 0 0;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6E2428;">${site.coordinates.lat.toFixed(4)}° N, ${site.coordinates.lng.toFixed(4)}° E</p>
        </div>
      `;
      marker.bindPopup(popupContent);

      marker.on('click', () => {
        if (callbacksRef.current.onClearOverride) {
          callbacksRef.current.onClearOverride();
        }
        callbacksRef.current.onSelectSite(site.id);
      });

      marker.addTo(group);
      if (isActive) popupMarker = marker;
    });

    if (mapOverride) {
      const overrideMarker = L.marker([mapOverride.lat, mapOverride.lng], {
        icon: createHeritageIcon('#B38A3C', true),
        title: mapOverride.label,
        zIndexOffset: 600,
      });
      overrideMarker.bindPopup(`
        <div style="min-width:190px;font-family:'Plus Jakarta Sans',sans-serif;color:#0E1B2E;">
          <p style="margin:0;font-family:'Cormorant Garamond',Georgia,serif;font-size:17px;font-weight:600;line-height:1.2;">${escapeHtml(mapOverride.label)}</p>
          <p style="margin:4px 0 0;font-size:12px;color:#434D5B;">${escapeHtml(mapOverride.address)}</p>
          <p style="margin:4px 0 0;font-family:'IBM Plex Mono',monospace;font-size:11px;color:#6E2428;">${mapOverride.lat.toFixed(4)}° N, ${mapOverride.lng.toFixed(4)}° E</p>
        </div>
      `);
      overrideMarker.addTo(group);
      popupMarker = overrideMarker;
    }

    if (popupMarker) {
      popupMarker.openPopup();
    }
  }, [selectedSiteId, mapOverride, viewMode]);

  // Smoothly pan/fly when destination selection changes
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    if (prevIdRef.current !== selectedSiteId || mapOverride) {
      prevIdRef.current = selectedSiteId;
      map.flyTo([activePoint.lat, activePoint.lng], 14, { duration: 0.7 });
      setZoom(14);
    }
  }, [selectedSiteId, mapOverride, activePoint.lat, activePoint.lng]);

  const handleZoomIn = () => {
    if (viewMode === 'interactive' && mapRef.current) {
      mapRef.current.zoomIn();
    } else {
      setZoom((z) => Math.min(18, z + 1));
    }
  };

  const handleZoomOut = () => {
    if (viewMode === 'interactive' && mapRef.current) {
      mapRef.current.zoomOut();
    } else {
      setZoom((z) => Math.max(4, z - 1));
    }
  };

  const handleReset = () => {
    setZoom(14);
    if (viewMode === 'interactive' && mapRef.current) {
      mapRef.current.flyTo([activePoint.lat, activePoint.lng], 14, { duration: 0.5 });
    }
  };

  return (
    <section
      id="map"
      className="border-t border-[#0E1B2E]/10 bg-[#EFEAE0] py-20 sm:py-24"
      aria-labelledby="map-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
              Key-Free Interactive Cartography
            </p>
            <h2
              id="map-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl lg:text-[42px]"
            >
              Locate Heritage Sites on the Map
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#434D5B] sm:text-base">
              Select any heritage site below to fly to its verified coordinates on a live,
              API-key-free OpenStreetMap &amp; satellite view, or open turn-by-turn routes directly
              in Google Maps.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setViewMode('interactive')}
              className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'interactive'
                  ? 'border-[#0E1B2E] bg-[#0E1B2E] text-[#F7F4EE]'
                  : 'border-[#0E1B2E]/20 bg-white text-[#0E1B2E] hover:border-[#0E1B2E]/50'
              }`}
            >
              Interactive Map
            </button>
            <button
              type="button"
              onClick={() => setViewMode('embed')}
              className={`cursor-pointer border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                viewMode === 'embed'
                  ? 'border-[#0E1B2E] bg-[#0E1B2E] text-[#F7F4EE]'
                  : 'border-[#0E1B2E]/20 bg-white text-[#0E1B2E] hover:border-[#0E1B2E]/50'
              }`}
            >
              OSM Embed View
            </button>
          </div>
        </div>

        {/* Site selector strip */}
        <div className="mb-6 flex flex-wrap items-center gap-2">
          {HERITAGE_SITES.map((site) => {
            const active = !mapOverride && site.id === selectedSiteId;
            return (
              <button
                key={site.id}
                type="button"
                onClick={() => {
                  if (onClearOverride) onClearOverride();
                  onSelectSite(site.id);
                }}
                className={`inline-flex cursor-pointer items-center gap-2 border px-4 py-2 text-xs font-medium transition-colors sm:text-sm whitespace-nowrap shrink-0 ${
                  active
                    ? 'border-[#6E2428] bg-[#6E2428] text-white'
                    : 'border-[#0E1B2E]/15 bg-white text-[#0E1B2E] hover:border-[#B38A3C]'
                }`}
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{site.name}</span>
              </button>
            );
          })}
          {mapOverride && onClearOverride && (
            <button
              type="button"
              onClick={onClearOverride}
              className="cursor-pointer border border-[#B38A3C] bg-[#B38A3C]/15 px-3.5 py-2 text-xs font-medium text-[#0E1B2E] hover:bg-[#B38A3C]/25 whitespace-nowrap shrink-0"
            >
              Showing: {mapOverride.label} ×
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Map Container */}
          <div className="relative overflow-hidden border border-[#0E1B2E]/15 bg-white lg:col-span-8">
            <div className="relative h-[440px] w-full sm:h-[500px]">
              {viewMode === 'embed' ? (
                <iframe
                  title={`OpenStreetMap Embed — ${activePoint.title}`}
                  src={osmEmbedUrl}
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              ) : (
                <div
                  ref={mapContainerRef}
                  className="z-0 h-full w-full"
                  aria-label={`Interactive map centered on ${activePoint.title}`}
                />
              )}

              {tileNotice && viewMode === 'interactive' && (
                <div className="pointer-events-none absolute top-3 right-3 left-3 z-[400] border border-amber-300 bg-amber-50/95 px-3 py-2 text-xs text-amber-950">
                  Some map tiles failed to load (network or tile server unavailable). You can still
                  open this location directly in Google Maps using the button on the right.
                </div>
              )}
            </div>

            {/* Custom Map Control Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#0E1B2E]/10 bg-[#F7F4EE] px-4 py-3">
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleZoomIn}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 border border-[#0E1B2E]/20 bg-white px-2.5 py-1.5 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
                  aria-label="Zoom in map"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Zoom</span>
                </button>
                <button
                  type="button"
                  onClick={handleZoomOut}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 border border-[#0E1B2E]/20 bg-white px-2.5 py-1.5 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
                  aria-label="Zoom out map"
                >
                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Out</span>
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 border border-[#0E1B2E]/20 bg-white px-2.5 py-1.5 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset</span>
                </button>
                {viewMode === 'interactive' && (
                  <button
                    type="button"
                    onClick={() => setMapTypeId((t) => (t === 'roadmap' ? 'hybrid' : 'roadmap'))}
                    className="inline-flex min-h-[36px] cursor-pointer items-center gap-1 border border-[#0E1B2E]/20 bg-white px-2.5 py-1.5 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
                  >
                    <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{mapTypeId === 'roadmap' ? 'Satellite' : 'Map View'}</span>
                  </button>
                )}
              </div>
              <p className="font-mono text-xs text-[#434D5B] tabular-nums">
                Zoom {zoom}x · {activePoint.lat.toFixed(4)}° N, {activePoint.lng.toFixed(4)}° E
              </p>
            </div>
          </div>

          {/* Location Details Panel */}
          <div className="flex flex-col justify-between border border-[#0E1B2E]/15 bg-white p-6 lg:col-span-4">
            <div>
              <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
                Selected Coordinates
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E]">
                {activePoint.title}
              </h3>
              <p className="mt-1 text-sm text-[#566070]">{activePoint.subtitle}</p>

              <dl className="mt-6 space-y-4 border-t border-[#0E1B2E]/10 pt-5 text-sm">
                <div>
                  <dt className="text-xs text-[#566070]">Address</dt>
                  <dd className="mt-1 leading-relaxed text-[#0E1B2E]">
                    {mapOverride ? mapOverride.address : selectedSite.address}
                  </dd>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-xs text-[#566070]">Latitude</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[#0E1B2E] tabular-nums">
                      {activePoint.lat.toFixed(4)}° N
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#566070]">Longitude</dt>
                    <dd className="mt-1 font-mono text-sm font-medium text-[#0E1B2E] tabular-nums">
                      {activePoint.lng.toFixed(4)}° E
                    </dd>
                  </div>
                </div>
                {!mapOverride && (
                  <>
                    <div>
                      <dt className="text-xs text-[#566070]">Visiting Hours</dt>
                      <dd className="mt-1 leading-relaxed text-[#0E1B2E]">
                        {selectedSite.visitingHours}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-[#566070]">Best Time to Visit</dt>
                      <dd className="mt-1 text-[#0E1B2E]">{selectedSite.bestTimeToVisit}</dd>
                    </div>
                  </>
                )}
              </dl>
            </div>

            <div className="mt-8 space-y-2.5 border-t border-[#0E1B2E]/10 pt-5">
              <a
                href={directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 bg-[#0E1B2E] px-4 py-2.5 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-[#172B47]"
              >
                <Navigation className="h-4 w-4" aria-hidden="true" />
                <span>Get Directions</span>
              </a>
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] w-full items-center justify-center gap-2 border border-[#0E1B2E]/25 bg-white px-4 py-2.5 text-sm font-medium text-[#0E1B2E] transition-colors hover:border-[#0E1B2E]"
              >
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
                <span>Open in Google Maps</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
