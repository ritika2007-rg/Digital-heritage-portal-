import { useEffect, useState } from 'react';
import { ArrowRight, Box, Compass, MapPin, Menu, X } from 'lucide-react';
import {
  CULTURAL_EVENTS,
  HERITAGE_SITES,
  HERO_IMAGE,
} from './data/heritageData';
import {
  TOTAL_DISTRICTS_COUNT,
  TOTAL_STATES_COUNT,
  TOTAL_UTS_COUNT,
} from './data/indiaDistricts';
import {
  ContributionSubmission,
  CulturalEvent,
  HeritageSite,
  ModelKey,
} from './types';
import { HeritageImage } from './components/HeritageImage';
import { Monument3DViewer } from './components/Monument3DViewer';
import { HeritageMapSection } from './components/HeritageMapSection';
import { VirtualWalkSection } from './components/VirtualWalkSection';
import { EventsSection } from './components/EventsSection';
import { ArchiveAndExplore } from './components/ArchiveAndExplore';
import { PreserveAndAbout } from './components/PreserveAndAbout';

const STORAGE_KEYS = {
  favourites: 'dhp_favourites_v1',
  recent: 'dhp_recently_viewed_v1',
  contributions: 'dhp_contributions_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [selectedSiteId, setSelectedSiteId] = useState<ModelKey>('mysore-palace');
  const [activeModalSite, setActiveModalSite] = useState<HeritageSite | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mapOverride, setMapOverride] = useState<{
    label: string;
    lat: number;
    lng: number;
    address: string;
  } | null>(null);

  const [favourites, setFavourites] = useState<ModelKey[]>(() =>
    readStorage<ModelKey[]>(STORAGE_KEYS.favourites, ['mysore-palace'])
  );
  const [recentlyViewed, setRecentlyViewed] = useState<ModelKey[]>(() =>
    readStorage<ModelKey[]>(STORAGE_KEYS.recent, ['mysore-palace', 'taj-mahal'])
  );
  const [contributions, setContributions] = useState<ContributionSubmission[]>(() =>
    readStorage<ContributionSubmission[]>(STORAGE_KEYS.contributions, [])
  );

  // Persist user data to LocalStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.favourites, JSON.stringify(favourites));
    } catch {
      // Ignore storage quota errors
    }
  }, [favourites]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewed));
    } catch {
      // Ignore storage quota errors
    }
  }, [recentlyViewed]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.contributions, JSON.stringify(contributions));
    } catch {
      // Ignore storage quota errors
    }
  }, [contributions]);

  const recordRecent = (id: ModelKey) => {
    setRecentlyViewed((prev) => [id, ...prev.filter((item) => item !== id)].slice(0, 6));
  };

  const scrollToSection = (sectionId: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleToggleFavourite = (id: ModelKey) => {
    setFavourites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleExploreSite = (site: HeritageSite) => {
    setSelectedSiteId(site.id);
    setMapOverride(null);
    recordRecent(site.id);
    setActiveModalSite(site);
  };

  const handleOpenIn3D = (id: ModelKey) => {
    setSelectedSiteId(id);
    recordRecent(id);
    scrollToSection('explorer-3d');
  };

  const handleOpenOnMap = (id: ModelKey) => {
    setMapOverride(null);
    setSelectedSiteId(id);
    recordRecent(id);
    scrollToSection('map');
  };

  const handleOpenWalk = (id: ModelKey) => {
    setSelectedSiteId(id);
    recordRecent(id);
    scrollToSection('virtual-walk');
  };

  const handleLocateEventOnMap = (ev: CulturalEvent) => {
    setMapOverride({
      label: `${ev.name} Venue`,
      lat: ev.coordinates.lat,
      lng: ev.coordinates.lng,
      address: ev.locationLabel,
    });
    scrollToSection('map');
  };

  const handleOpenRelatedSite = (siteId: ModelKey) => {
    const found = HERITAGE_SITES.find((s) => s.id === siteId);
    if (found) {
      handleExploreSite(found);
    }
  };

  const handleAddContribution = (entry: ContributionSubmission) => {
    setContributions((prev) => [entry, ...prev]);
  };

  const handleDeleteContribution = (id: string) => {
    setContributions((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <div className="min-h-screen bg-[#F7F4EE] text-[#1D2430]">
      {/* TOP BAR CONTRACT: 3 clean zones separated by gap-8 */}
      <header className="sticky top-0 z-40 border-b border-[#D4B062]/25 bg-[#0E1B2E]/96 text-[#F7F4EE]">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-4 lg:px-10">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-serif text-xl font-semibold tracking-tight text-[#F7F4EE] whitespace-nowrap shrink-0 sm:text-2xl"
          >
            Digital Heritage Portal
          </a>

          {/* Zone 2: 5 concise single-line text nav links */}
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#E2E8F0] md:flex" aria-label="Primary navigation">
            <a
              href="#explore"
              className="transition-colors hover:text-[#D4B062] whitespace-nowrap shrink-0"
            >
              Explore India
            </a>
            <a
              href="#map"
              className="transition-colors hover:text-[#D4B062] whitespace-nowrap shrink-0"
            >
              Maps
            </a>
            <a
              href="#explorer-3d"
              className="transition-colors hover:text-[#D4B062] whitespace-nowrap shrink-0"
            >
              3D Explorer
            </a>
            <a
              href="#virtual-walk"
              className="transition-colors hover:text-[#D4B062] whitespace-nowrap shrink-0"
            >
              Virtual Walks
            </a>
            <a
              href="#events"
              className="transition-colors hover:text-[#D4B062] whitespace-nowrap shrink-0"
            >
              Events
            </a>
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#favourites"
              className="hidden border border-[#D4B062] bg-[#D4B062] px-4 py-2 text-xs font-semibold text-[#0E1B2E] transition-colors hover:bg-[#e1c074] md:inline-flex whitespace-nowrap shrink-0"
            >
              Saved ({favourites.length})
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="inline-flex min-h-[40px] min-w-[40px] cursor-pointer items-center justify-center border border-[#F7F4EE]/25 text-[#F7F4EE] md:hidden"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            className="border-t border-[#F7F4EE]/15 bg-[#0E1B2E] px-6 py-4 md:hidden"
            aria-label="Mobile navigation"
          >
            <div className="grid grid-cols-2 gap-3 text-sm font-medium text-[#E2E8F0]">
              {[
                { id: 'home', label: 'Home' },
                { id: 'explore', label: 'Explore India' },
                { id: 'map', label: 'Maps' },
                { id: 'explorer-3d', label: '3D Explorer' },
                { id: 'virtual-walk', label: 'Virtual Walks' },
                { id: 'events', label: 'Cultural Events' },
                { id: 'archive', label: 'Archive' },
                { id: 'favourites', label: `Saved (${favourites.length})` },
                { id: 'preserve', label: 'Preserve' },
                { id: 'about', label: 'About' },
              ].map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="cursor-pointer py-2 text-left hover:text-[#D4B062]"
                >
                  {link.label}
                </button>
              ))}
            </div>
          </nav>
        )}
      </header>

      <main>
        {/* HERO SECTION */}
        <section
          id="home"
          className="relative flex min-h-[580px] items-end overflow-hidden bg-[#0E1B2E] sm:min-h-[650px]"
        >
          <img
            src={HERO_IMAGE}
            alt="Illuminated Indian heritage palace courtyard reflected in a tranquil pool at twilight"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0E1B2E] via-[#0E1B2E]/62 to-[#0E1B2E]/35" />

          <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pt-28 pb-16 lg:px-10 lg:pb-20">
            <div className="max-w-3xl">
              <p className="text-xs font-medium tracking-[0.2em] text-[#D4B062] uppercase">
                Indian Architectural & Cultural Archive
              </p>
              <h1 className="mt-3 font-serif text-4xl leading-[1.08] font-semibold text-[#F7F4EE] sm:text-5xl lg:text-6xl">
                Preserving India’s Living Heritage Through Maps, 3D & Story
              </h1>
              <p className="mt-5 max-w-2xl text-sm leading-relaxed text-[#E2E8F0] sm:text-base">
                Explore {TOTAL_STATES_COUNT} states and {TOTAL_UTS_COUNT} union territories,
                locate monuments on an interactive key-free map with Google Maps directions, inspect procedural Three.js architectural
                models, and walk curated guided tours across India’s iconic sites.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <a
                  href="#explore"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#D4B062] px-6 py-3 text-sm font-semibold text-[#0E1B2E] transition-colors hover:bg-[#e1c074] whitespace-nowrap shrink-0"
                >
                  <span>Explore Heritage</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href="#explorer-3d"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-[#F7F4EE]/40 bg-[#0E1B2E]/50 px-6 py-3 text-sm font-medium text-[#F7F4EE] transition-colors hover:border-[#D4B062] hover:text-[#D4B062] whitespace-nowrap shrink-0"
                >
                  <Box className="h-4 w-4" aria-hidden="true" />
                  <span>Open 3D Explorer</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* STATISTICS RIBBON */}
        <section
          aria-label="Portal statistics"
          className="border-b border-[#0E1B2E]/12 bg-[#0E1B2E] text-[#F7F4EE]"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-2 divide-y divide-[#D4B062]/20 sm:grid-cols-4 sm:divide-x sm:divide-y-0">
            <div className="px-6 py-6 text-center">
              <p className="font-serif text-3xl font-semibold text-[#D4B062] tabular-nums sm:text-4xl">
                {TOTAL_STATES_COUNT + TOTAL_UTS_COUNT}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">
                {TOTAL_STATES_COUNT} States · {TOTAL_UTS_COUNT} UTs
              </p>
            </div>
            <div className="px-6 py-6 text-center">
              <p className="font-serif text-3xl font-semibold text-[#D4B062] tabular-nums sm:text-4xl">
                {TOTAL_DISTRICTS_COUNT}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">Indexed Districts</p>
            </div>
            <div className="px-6 py-6 text-center">
              <p className="font-serif text-3xl font-semibold text-[#D4B062] tabular-nums sm:text-4xl">
                {HERITAGE_SITES.length}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">3D Monuments & Tours</p>
            </div>
            <div className="px-6 py-6 text-center">
              <p className="font-serif text-3xl font-semibold text-[#D4B062] tabular-nums sm:text-4xl">
                {CULTURAL_EVENTS.length}
              </p>
              <p className="mt-1 text-xs text-[#CBD5E1]">Featured Festivals</p>
            </div>
          </div>
        </section>

        {/* FEATURED HERITAGE LOCATIONS PREVIEW */}
        <section className="bg-white py-20 sm:py-24" aria-labelledby="featured-heading">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
                  Curated Collection
                </p>
                <h2
                  id="featured-heading"
                  className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl"
                >
                  Featured Heritage Locations
                </h2>
              </div>
              <a
                href="#explore"
                className="text-xs font-medium text-[#6E2428] underline underline-offset-4 hover:text-[#0E1B2E] whitespace-nowrap shrink-0"
              >
                Filter by State & District →
              </a>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {HERITAGE_SITES.map((site) => (
                <article
                  key={site.id}
                  className="group flex flex-col border border-[#0E1B2E]/12 bg-[#F7F4EE]/55 transition-colors hover:border-[#B38A3C]"
                >
                  <HeritageImage
                    src={site.image}
                    alt={site.imageAlt}
                    fallbackTitle={site.name}
                    className="aspect-[4/3] w-full"
                    imgClassName="group-hover:scale-105"
                  />
                  <div className="flex flex-1 flex-col p-5">
                    <p className="text-xs text-[#566070]">
                      {site.state} · {site.district}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0E1B2E]">
                      {site.name}
                    </h3>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-[#434D5B]">
                      {site.shortDescription}
                    </p>
                    <div className="mt-4 flex items-center gap-2 border-t border-[#0E1B2E]/10 pt-3">
                      <button
                        type="button"
                        onClick={() => handleExploreSite(site)}
                        className="cursor-pointer text-xs font-semibold text-[#0E1B2E] hover:text-[#6E2428]"
                      >
                        Details
                      </button>
                      <span className="text-[#0E1B2E]/25" aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => handleOpenOnMap(site.id)}
                        className="cursor-pointer text-xs text-[#566070] hover:text-[#0E1B2E]"
                      >
                        Map
                      </button>
                      <span className="text-[#0E1B2E]/25" aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => handleOpenIn3D(site.id)}
                        className="cursor-pointer text-xs text-[#566070] hover:text-[#0E1B2E]"
                      >
                        3D
                      </button>
                      <span className="text-[#0E1B2E]/25" aria-hidden="true">·</span>
                      <button
                        type="button"
                        onClick={() => handleOpenWalk(site.id)}
                        className="cursor-pointer text-xs text-[#566070] hover:text-[#0E1B2E]"
                      >
                        Tour
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>

            {/* Interactive Experience Preview Bar */}
            <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#0E1B2E]/12 pt-10 md:grid-cols-3">
              <button
                type="button"
                onClick={() => scrollToSection('map')}
                className="flex cursor-pointer items-start gap-4 border border-[#0E1B2E]/12 bg-[#F7F4EE] p-5 text-left transition-colors hover:border-[#B38A3C]"
              >
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#6E2428]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                    Interactive Google Map
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#434D5B]">
                    Pin locations, switch satellite layers, and launch directions.
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('explorer-3d')}
                className="flex cursor-pointer items-start gap-4 border border-[#0E1B2E]/12 bg-[#F7F4EE] p-5 text-left transition-colors hover:border-[#B38A3C]"
              >
                <Box className="mt-1 h-5 w-5 shrink-0 text-[#6E2428]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                    3D Heritage Explorer
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#434D5B]">
                    Rotate and zoom four unique Three.js monument models.
                  </p>
                </div>
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('virtual-walk')}
                className="flex cursor-pointer items-start gap-4 border border-[#0E1B2E]/12 bg-[#F7F4EE] p-5 text-left transition-colors hover:border-[#B38A3C]"
              >
                <Compass className="mt-1 h-5 w-5 shrink-0 text-[#6E2428]" aria-hidden="true" />
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                    Virtual Heritage Walks
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#434D5B]">
                    Guided stop-by-stop tours with historical notes and facts.
                  </p>
                </div>
              </button>
            </div>
          </div>
        </section>

        {/* EXPLORE INDIA (3-LEVEL) + DIGITAL HERITAGE ARCHIVE */}
        <ArchiveAndExplore
          favourites={favourites}
          onToggleFavourite={handleToggleFavourite}
          onExploreSite={handleExploreSite}
          onOpenIn3D={handleOpenIn3D}
          onOpenOnMap={handleOpenOnMap}
          onOpenWalk={handleOpenWalk}
          activeModalSite={activeModalSite}
          onCloseModal={() => setActiveModalSite(null)}
        />

        {/* KEY-FREE INTERACTIVE MAP SECTION */}
        <HeritageMapSection
          selectedSiteId={selectedSiteId}
          onSelectSite={(id) => {
            setSelectedSiteId(id);
            recordRecent(id);
          }}
          mapOverride={mapOverride}
          onClearOverride={() => setMapOverride(null)}
        />

        {/* INTERACTIVE THREE.JS 3D EXPLORER */}
        <Monument3DViewer
          selectedSiteId={selectedSiteId}
          onSelectSite={(id) => {
            setSelectedSiteId(id);
            recordRecent(id);
          }}
        />

        {/* VIRTUAL HERITAGE WALK */}
        <VirtualWalkSection
          selectedSiteId={selectedSiteId}
          onSelectSite={(id) => {
            setSelectedSiteId(id);
            recordRecent(id);
          }}
          onOpenIn3D={handleOpenIn3D}
        />

        {/* CULTURAL EVENTS (MYSURU DASARA & TAJ MAHOTSAV) */}
        <EventsSection
          onLocateEventOnMap={handleLocateEventOnMap}
          onOpenRelatedSite={handleOpenRelatedSite}
        />

        {/* FAVOURITES, PRESERVE FORM & ABOUT */}
        <PreserveAndAbout
          favourites={favourites}
          recentlyViewed={recentlyViewed}
          contributions={contributions}
          onToggleFavourite={handleToggleFavourite}
          onExploreSite={handleExploreSite}
          onAddContribution={handleAddContribution}
          onDeleteContribution={handleDeleteContribution}
        />
      </main>

      {/* PROFESSIONAL HERITAGE FOOTER */}
      <footer className="border-t border-[#D4B062]/30 bg-[#0E1B2E] text-[#CBD5E1]">
        <div className="mx-auto max-w-7xl px-6 py-14 lg:px-10">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <p className="font-serif text-2xl font-semibold text-[#F7F4EE]">
                Digital Heritage Portal
              </p>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#94A3B8]">
                An educational web platform showcasing India’s architectural monuments, sacred
                coastal shrines, natural karst formations, and living cultural festivals.
              </p>
            </div>
            <div className="md:col-span-3">
              <p className="text-xs font-semibold tracking-widest text-[#D4B062] uppercase">
                Navigation
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a href="#explore" className="hover:text-[#F7F4EE]">Explore India</a></li>
                <li><a href="#map" className="hover:text-[#F7F4EE]">Interactive Maps</a></li>
                <li><a href="#explorer-3d" className="hover:text-[#F7F4EE]">3D Explorer</a></li>
                <li><a href="#virtual-walk" className="hover:text-[#F7F4EE]">Virtual Walks</a></li>
                <li><a href="#events" className="hover:text-[#F7F4EE]">Cultural Events</a></li>
              </ul>
            </div>
            <div className="md:col-span-4">
              <p className="text-xs font-semibold tracking-widest text-[#D4B062] uppercase">
                Archive & Stewardship
              </p>
              <ul className="mt-3 space-y-2 text-sm">
                <li><a href="#archive" className="hover:text-[#F7F4EE]">Digital Heritage Archive</a></li>
                <li><a href="#favourites" className="hover:text-[#F7F4EE]">Favourites & History</a></li>
                <li><a href="#preserve" className="hover:text-[#F7F4EE]">Preserve Heritage Form</a></li>
                <li><a href="#about" className="hover:text-[#F7F4EE]">About & References</a></li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[#F7F4EE]/12 pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
            <p>© {new Date().getFullYear()} Digital Heritage Portal · Academic Engineering Project</p>
            <p>
              Data sourced from ASI, UNESCO, Karnataka Tourism & UP Tourism. Favourites and demo
              submissions stored locally in browser.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
