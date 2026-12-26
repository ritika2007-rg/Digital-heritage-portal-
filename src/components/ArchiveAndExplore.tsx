import { useMemo, useState } from 'react';
import {
  Box,
  Compass,
  ExternalLink,
  Heart,
  MapPin,
  Search,
  X,
} from 'lucide-react';
import { HERITAGE_CATEGORIES, HERITAGE_SITES } from '../data/heritageData';
import {
  INDIA_STATES_AND_UTS,
  TOTAL_DISTRICTS_COUNT,
  TOTAL_STATES_COUNT,
  TOTAL_UTS_COUNT,
} from '../data/indiaDistricts';
import { HeritageCategory, HeritageSite, ModelKey } from '../types';
import { HeritageImage } from './HeritageImage';

interface ArchiveAndExploreProps {
  favourites: ModelKey[];
  onToggleFavourite: (id: ModelKey) => void;
  onExploreSite: (site: HeritageSite) => void;
  onOpenIn3D: (id: ModelKey) => void;
  onOpenOnMap: (id: ModelKey) => void;
  onOpenWalk: (id: ModelKey) => void;
  activeModalSite: HeritageSite | null;
  onCloseModal: () => void;
}

export function ArchiveAndExplore({
  favourites,
  onToggleFavourite,
  onExploreSite,
  onOpenIn3D,
  onOpenOnMap,
  onOpenWalk,
  activeModalSite,
  onCloseModal,
}: ArchiveAndExploreProps) {
  // ---- Explore India 3-level State -> District -> Heritage selector ----
  const [selectedState, setSelectedState] = useState<string>('Karnataka');
  const [selectedDistrict, setSelectedDistrict] = useState<string>('All');
  const [categoryFilter, setCategoryFilter] = useState<HeritageCategory | 'All'>('All');
  const [exploreQuery, setExploreQuery] = useState('');

  // ---- Digital Heritage Archive filters ----
  const [archiveQuery, setArchiveQuery] = useState('');
  const [archiveCategory, setArchiveCategory] = useState<HeritageCategory | 'All'>('All');

  const currentStateObj = useMemo(
    () => INDIA_STATES_AND_UTS.find((s) => s.name === selectedState) || null,
    [selectedState]
  );

  const availableDistricts = useMemo(
    () => currentStateObj?.districts || [],
    [currentStateObj]
  );

  const handleStateChange = (newState: string) => {
    setSelectedState(newState);
    setSelectedDistrict('All');
  };

  const filteredExploreSites = useMemo(() => {
    return HERITAGE_SITES.filter((site) => {
      if (selectedState !== 'All' && site.state !== selectedState) return false;
      if (selectedDistrict !== 'All' && site.district !== selectedDistrict) return false;
      if (categoryFilter !== 'All') {
        const matchesPrimary = site.category === categoryFilter;
        const matchesSecondary = site.secondaryCategories?.includes(categoryFilter);
        if (!matchesPrimary && !matchesSecondary) return false;
      }
      if (exploreQuery.trim()) {
        const q = exploreQuery.toLowerCase();
        const hay = `${site.name} ${site.state} ${site.district} ${site.category} ${site.shortDescription} ${site.architecturalStyle}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedState, selectedDistrict, categoryFilter, exploreQuery]);

  const filteredArchiveSites = useMemo(() => {
    return HERITAGE_SITES.filter((site) => {
      if (archiveCategory !== 'All') {
        const matches =
          site.category === archiveCategory || site.secondaryCategories?.includes(archiveCategory);
        if (!matches) return false;
      }
      if (archiveQuery.trim()) {
        const q = archiveQuery.toLowerCase();
        const hay = `${site.accessionId} ${site.name} ${site.alternateName || ''} ${site.state} ${site.district} ${site.category} ${site.era} ${site.historicalBackground}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [archiveQuery, archiveCategory]);

  const stateRecordCount = (stName: string) =>
    HERITAGE_SITES.filter((s) => s.state === stName).length;

  return (
    <>
      {/* SECTION 4: EXPLORE INDIA — STATE -> DISTRICT -> HERITAGE */}
      <section
        id="explore"
        className="border-t border-[#0E1B2E]/10 bg-[#F7F4EE] py-20 sm:py-24"
        aria-labelledby="explore-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
                Three-Level Discovery System
              </p>
              <h2
                id="explore-heading"
                className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl lg:text-[42px]"
              >
                Explore India: State to District to Heritage
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#434D5B] sm:text-base">
                Browse all {TOTAL_STATES_COUNT} Indian states and {TOTAL_UTS_COUNT} union
                territories ({TOTAL_DISTRICTS_COUNT} districts). Districts update dynamically when
                you change the selected state, displaying documented heritage records for that area.
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                setSelectedState('All');
                setSelectedDistrict('All');
                setCategoryFilter('All');
                setExploreQuery('');
              }}
              className="cursor-pointer self-start text-xs font-medium text-[#6E2428] underline underline-offset-4 hover:text-[#0E1B2E] lg:self-auto whitespace-nowrap shrink-0"
            >
              Show All Documented Sites ({HERITAGE_SITES.length})
            </button>
          </div>

          {/* 3-Step Cascading Filter Bar */}
          <div className="border border-[#0E1B2E]/15 bg-white p-5 sm:p-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {/* Step 1: State / UT */}
              <div>
                <label
                  htmlFor="state-select"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0E1B2E] uppercase"
                >
                  Step 1 · State / Union Territory
                </label>
                <select
                  id="state-select"
                  value={selectedState}
                  onChange={(e) => handleStateChange(e.target.value)}
                  className="min-h-[44px] w-full cursor-pointer border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E] focus:border-[#B38A3C]"
                >
                  <option value="All">All States & Union Territories (36)</option>
                  <optgroup label="States (28)">
                    {INDIA_STATES_AND_UTS.filter((s) => s.type === 'State').map((st) => {
                      const cnt = stateRecordCount(st.name);
                      return (
                        <option key={st.name} value={st.name}>
                          {st.name}
                          {cnt > 0 ? ` (${cnt} heritage)` : ''}
                        </option>
                      );
                    })}
                  </optgroup>
                  <optgroup label="Union Territories (8)">
                    {INDIA_STATES_AND_UTS.filter((s) => s.type === 'Union Territory').map((ut) => {
                      const cnt = stateRecordCount(ut.name);
                      return (
                        <option key={ut.name} value={ut.name}>
                          {ut.name}
                          {cnt > 0 ? ` (${cnt} heritage)` : ''}
                        </option>
                      );
                    })}
                  </optgroup>
                </select>
              </div>

              {/* Step 2: Dynamic District */}
              <div>
                <label
                  htmlFor="district-select"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0E1B2E] uppercase"
                >
                  Step 2 · District
                </label>
                <select
                  id="district-select"
                  value={selectedDistrict}
                  onChange={(e) => setSelectedDistrict(e.target.value)}
                  disabled={selectedState === 'All'}
                  className="min-h-[44px] w-full cursor-pointer border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E] focus:border-[#B38A3C] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <option value="All">
                    {selectedState === 'All'
                      ? 'Select a state first'
                      : `All Districts in ${selectedState} (${availableDistricts.length})`}
                  </option>
                  {availableDistricts.map((dist) => {
                    const distCnt = HERITAGE_SITES.filter(
                      (s) => s.state === selectedState && s.district === dist
                    ).length;
                    return (
                      <option key={dist} value={dist}>
                        {dist}
                        {distCnt > 0 ? ` (${distCnt} heritage)` : ''}
                      </option>
                    );
                  })}
                </select>
              </div>

              {/* Step 3: Search */}
              <div>
                <label
                  htmlFor="explore-search"
                  className="mb-1.5 block text-xs font-semibold tracking-wide text-[#0E1B2E] uppercase"
                >
                  Step 3 · Search Locations
                </label>
                <div className="relative">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#566070]"
                    aria-hidden="true"
                  />
                  <input
                    id="explore-search"
                    type="search"
                    value={exploreQuery}
                    onChange={(e) => setExploreQuery(e.target.value)}
                    placeholder="Search monument, district, style…"
                    className="min-h-[44px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] py-2 pr-3 pl-9 text-sm text-[#0E1B2E] placeholder:text-[#566070]/75 focus:border-[#B38A3C]"
                  />
                </div>
              </div>
            </div>

            {/* Category Filter Buttons */}
            <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#0E1B2E]/10 pt-4">
              <span className="mr-1 text-xs font-medium text-[#566070]">Category:</span>
              {(['All', ...HERITAGE_CATEGORIES] as const).map((cat) => {
                const active = categoryFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setCategoryFilter(cat)}
                    className={`cursor-pointer border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'border-[#0E1B2E] bg-[#0E1B2E] text-white'
                        : 'border-[#0E1B2E]/15 bg-[#F7F4EE] text-[#0E1B2E] hover:border-[#B38A3C]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Results Summary */}
          <div className="mt-6 mb-5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#566070]">
            <p className="tabular-nums">
              Showing <span className="font-semibold text-[#0E1B2E]">{filteredExploreSites.length}</span>{' '}
              documented heritage {filteredExploreSites.length === 1 ? 'location' : 'locations'}
              {selectedState !== 'All' && ` in ${selectedState}`}
              {selectedDistrict !== 'All' && ` · ${selectedDistrict} district`}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  setSelectedState('Karnataka');
                  setSelectedDistrict('Mysuru');
                  setCategoryFilter('All');
                }}
                className="cursor-pointer text-[#6E2428] hover:underline"
              >
                Quick: Mysuru
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedState('Karnataka');
                  setSelectedDistrict('Uttara Kannada');
                  setCategoryFilter('All');
                }}
                className="cursor-pointer text-[#6E2428] hover:underline"
              >
                Quick: Uttara Kannada
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedState('Uttar Pradesh');
                  setSelectedDistrict('Agra');
                  setCategoryFilter('All');
                }}
                className="cursor-pointer text-[#6E2428] hover:underline"
              >
                Quick: Agra
              </button>
            </div>
          </div>

          {/* Heritage Result Cards or Empty State */}
          {filteredExploreSites.length === 0 ? (
            <div className="border border-[#0E1B2E]/15 bg-white px-6 py-14 text-center">
              <Compass className="mx-auto h-9 w-9 text-[#B38A3C]" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-2xl font-semibold text-[#0E1B2E]">
                No Heritage Locations Recorded Yet
              </h3>
              <p className="mx-auto mt-2 max-w-lg text-sm leading-relaxed text-[#434D5B]">
                No heritage sites match{' '}
                <span className="font-medium text-[#0E1B2E]">
                  {selectedDistrict !== 'All' ? `${selectedDistrict}, ` : ''}
                  {selectedState === 'All' ? 'India' : selectedState}
                </span>
                {categoryFilter !== 'All' ? ` under the ${categoryFilter} category` : ''}. This
                initial academic dataset includes curated sites in Karnataka (Mysuru, Uttara
                Kannada) and Uttar Pradesh (Agra). You can suggest a location in the Preserve
                Heritage section below.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setSelectedState('All');
                    setSelectedDistrict('All');
                    setCategoryFilter('All');
                    setExploreQuery('');
                  }}
                  className="cursor-pointer bg-[#0E1B2E] px-5 py-2.5 text-xs font-medium text-white hover:bg-[#172B47]"
                >
                  View All Documented Sites
                </button>
                <a
                  href="#preserve"
                  className="border border-[#0E1B2E]/25 bg-white px-5 py-2.5 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
                >
                  Suggest a Heritage Site
                </a>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredExploreSites.map((site) => {
                const isFav = favourites.includes(site.id);
                return (
                  <article
                    key={site.id}
                    className="flex flex-col border border-[#0E1B2E]/15 bg-white transition-colors hover:border-[#B38A3C]"
                  >
                    <div className="relative">
                      <HeritageImage
                        src={site.image}
                        alt={site.imageAlt}
                        fallbackTitle={site.name}
                        className="aspect-[16/10] w-full"
                      />
                      <button
                        type="button"
                        onClick={() => onToggleFavourite(site.id)}
                        aria-label={isFav ? `Remove ${site.name} from favourites` : `Save ${site.name} to favourites`}
                        className={`absolute top-3 right-3 inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-xs font-medium transition-colors ${
                          isFav
                            ? 'border-[#6E2428] bg-[#6E2428] text-white'
                            : 'border-[#0E1B2E]/20 bg-white/95 text-[#0E1B2E] hover:border-[#6E2428]'
                        }`}
                      >
                        <Heart className={`h-3.5 w-3.5 ${isFav ? 'fill-current' : ''}`} aria-hidden="true" />
                        <span>{isFav ? 'Saved' : 'Save'}</span>
                      </button>
                    </div>

                    <div className="flex flex-1 flex-col p-6">
                      <p className="text-xs text-[#566070]">
                        {site.category} · {site.state} · {site.district} · {site.era}
                      </p>
                      <h3 className="mt-1.5 font-serif text-3xl font-semibold text-[#0E1B2E]">
                        {site.name}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-[#374151]">
                        {site.historicalBackground}
                      </p>
                      <p className="mt-3 text-xs leading-relaxed text-[#434D5B]">
                        <span className="font-semibold text-[#0E1B2E]">Importance:</span>{' '}
                        {site.importance}
                      </p>
                      <p className="mt-3 flex items-start gap-1.5 text-xs text-[#566070]">
                        <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6E2428]" aria-hidden="true" />
                        <span>{site.address}</span>
                      </p>

                      <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#0E1B2E]/10 pt-4">
                        <button
                          type="button"
                          onClick={() => onExploreSite(site)}
                          className="min-h-[40px] cursor-pointer bg-[#0E1B2E] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#172B47] whitespace-nowrap shrink-0"
                        >
                          Explore Details
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenOnMap(site.id)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-[#0E1B2E]/20 bg-[#F7F4EE] px-3 py-2 text-xs font-medium text-[#0E1B2E] hover:border-[#B38A3C] whitespace-nowrap shrink-0"
                        >
                          <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Map</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenIn3D(site.id)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-[#0E1B2E]/20 bg-[#F7F4EE] px-3 py-2 text-xs font-medium text-[#0E1B2E] hover:border-[#B38A3C] whitespace-nowrap shrink-0"
                        >
                          <Box className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>3D View</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenWalk(site.id)}
                          className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 border border-[#0E1B2E]/20 bg-[#F7F4EE] px-3 py-2 text-xs font-medium text-[#0E1B2E] hover:border-[#B38A3C] whitespace-nowrap shrink-0"
                        >
                          <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Walk</span>
                        </button>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* SECTION 9: DIGITAL HERITAGE ARCHIVE */}
      <section
        id="archive"
        className="border-t border-[#0E1B2E]/10 bg-white py-20 sm:py-24"
        aria-labelledby="archive-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
                Curatorial Catalog
              </p>
              <h2
                id="archive-heading"
                className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl lg:text-[42px]"
              >
                Digital Heritage Archive
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#434D5B] sm:text-base">
                Searchable institutional ledger containing accession IDs, historical chronologies,
                architectural classifications, and source citations.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="relative min-w-[220px]">
                <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#566070]" aria-hidden="true" />
                <input
                  type="search"
                  aria-label="Search heritage archive"
                  value={archiveQuery}
                  onChange={(e) => setArchiveQuery(e.target.value)}
                  placeholder="Search archive…"
                  className="min-h-[42px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] py-2 pr-3 pl-9 text-sm text-[#0E1B2E] placeholder:text-[#566070]/75"
                />
              </div>
              <select
                aria-label="Filter archive by category"
                value={archiveCategory}
                onChange={(e) => setArchiveCategory(e.target.value as HeritageCategory | 'All')}
                className="min-h-[42px] cursor-pointer border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E]"
              >
                <option value="All">All Categories</option>
                {HERITAGE_CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {filteredArchiveSites.length === 0 ? (
            <div className="border border-[#0E1B2E]/12 bg-[#F7F4EE] p-10 text-center">
              <p className="text-sm text-[#434D5B]">No archive records matched your query.</p>
            </div>
          ) : (
            <div className="divide-y divide-[#0E1B2E]/12 border-t border-b border-[#0E1B2E]/15">
              {filteredArchiveSites.map((site) => (
                <div
                  key={site.id}
                  className="grid grid-cols-1 items-center gap-5 py-5 transition-colors hover:bg-[#F7F4EE]/60 md:grid-cols-12 md:px-3"
                >
                  <div className="md:col-span-2">
                    <HeritageImage
                      src={site.image}
                      alt={site.imageAlt}
                      fallbackTitle={site.name}
                      className="aspect-[4/3] w-full border border-[#0E1B2E]/10"
                    />
                  </div>
                  <div className="md:col-span-7">
                    <p className="font-mono text-xs text-[#6E2428] tabular-nums">
                      {site.accessionId} · {site.category} · {site.era}
                    </p>
                    <h3 className="mt-1 font-serif text-2xl font-semibold text-[#0E1B2E]">
                      {site.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#566070]">
                      {site.district}, {site.state} · {site.architecturalStyle}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[#374151]">
                      {site.shortDescription}
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 md:col-span-3 md:justify-end">
                    <button
                      type="button"
                      onClick={() => onExploreSite(site)}
                      className="min-h-[40px] cursor-pointer bg-[#0E1B2E] px-4 py-2 text-xs font-medium text-white hover:bg-[#172B47] whitespace-nowrap shrink-0"
                    >
                      Open Record
                    </button>
                    <button
                      type="button"
                      onClick={() => onToggleFavourite(site.id)}
                      className={`inline-flex min-h-[40px] cursor-pointer items-center justify-center border px-3 py-2 text-xs font-medium ${
                        favourites.includes(site.id)
                          ? 'border-[#6E2428] bg-[#6E2428] text-white'
                          : 'border-[#0E1B2E]/20 bg-white text-[#0E1B2E]'
                      }`}
                      aria-label={`Toggle favourite for ${site.name}`}
                    >
                      <Heart
                        className={`h-3.5 w-3.5 ${favourites.includes(site.id) ? 'fill-current' : ''}`}
                        aria-hidden="true"
                      />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* HERITAGE ACCESSION DETAIL MODAL */}
      {activeModalSite && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1B2E]/78 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="site-modal-title"
          onClick={onCloseModal}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto border border-[#D4B062]/45 bg-[#F7F4EE] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0E1B2E]/15 pb-4">
              <div>
                <p className="font-mono text-xs text-[#6E2428]">
                  {activeModalSite.accessionId} · {activeModalSite.category}
                </p>
                <h3
                  id="site-modal-title"
                  className="mt-1 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl"
                >
                  {activeModalSite.name}
                </h3>
                {activeModalSite.alternateName && (
                  <p className="text-sm text-[#566070]">{activeModalSite.alternateName}</p>
                )}
              </div>
              <button
                type="button"
                onClick={onCloseModal}
                className="cursor-pointer border border-[#0E1B2E]/20 bg-white p-2 text-[#0E1B2E] hover:border-[#0E1B2E]"
                aria-label="Close heritage details"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <HeritageImage
              src={activeModalSite.image}
              alt={activeModalSite.imageAlt}
              fallbackTitle={activeModalSite.name}
              className="mt-5 aspect-[16/9] w-full border border-[#0E1B2E]/10"
            />

            <dl className="mt-6 grid grid-cols-1 gap-4 border-b border-[#0E1B2E]/12 pb-6 text-sm sm:grid-cols-2">
              <div>
                <dt className="text-xs text-[#566070]">Location</dt>
                <dd className="mt-0.5 font-medium text-[#0E1B2E]">
                  {activeModalSite.district}, {activeModalSite.state}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#566070]">Period / Construction</dt>
                <dd className="mt-0.5 font-medium text-[#0E1B2E]">{activeModalSite.era}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#566070]">Patron / Origin</dt>
                <dd className="mt-0.5 font-medium text-[#0E1B2E]">{activeModalSite.builtBy}</dd>
              </div>
              <div>
                <dt className="text-xs text-[#566070]">Coordinates</dt>
                <dd className="mt-0.5 font-mono text-xs font-medium text-[#0E1B2E] tabular-nums">
                  {activeModalSite.coordinates.lat.toFixed(4)}° N,{' '}
                  {activeModalSite.coordinates.lng.toFixed(4)}° E
                </dd>
              </div>
            </dl>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-[#2D3644]">
              <div>
                <h4 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                  Historical Background
                </h4>
                <p className="mt-1">{activeModalSite.historicalBackground}</p>
              </div>
              <div>
                <h4 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                  Architectural & Cultural Importance
                </h4>
                <p className="mt-1">{activeModalSite.importance}</p>
              </div>
              <div>
                <h4 className="font-serif text-xl font-semibold text-[#0E1B2E]">Key Highlights</h4>
                <ul className="mt-2 space-y-1.5">
                  {activeModalSite.keyHighlights.map((hl) => (
                    <li key={hl} className="flex items-start gap-2">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#B38A3C]" aria-hidden="true" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h4 className="text-xs font-semibold tracking-wider text-[#566070] uppercase">
                  Verified Sources
                </h4>
                <div className="mt-2 flex flex-wrap gap-3">
                  {activeModalSite.sources.map((src) => (
                    <a
                      key={src.url}
                      href={src.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[#6E2428] underline underline-offset-4 hover:text-[#0E1B2E]"
                    >
                      <span>{src.label}</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#0E1B2E]/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  onOpenIn3D(activeModalSite.id);
                  onCloseModal();
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 bg-[#0E1B2E] px-4 py-2 text-xs font-medium text-white hover:bg-[#172B47]"
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Open in 3D Explorer</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenOnMap(activeModalSite.id);
                  onCloseModal();
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-[#0E1B2E]/25 bg-white px-4 py-2 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View on Map</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  onOpenWalk(activeModalSite.id);
                  onCloseModal();
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 border border-[#0E1B2E]/25 bg-white px-4 py-2 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
              >
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Start Virtual Walk</span>
              </button>
              <button
                type="button"
                onClick={() => onToggleFavourite(activeModalSite.id)}
                className={`inline-flex min-h-[42px] cursor-pointer items-center gap-2 border px-4 py-2 text-xs font-medium ${
                  favourites.includes(activeModalSite.id)
                    ? 'border-[#6E2428] bg-[#6E2428] text-white'
                    : 'border-[#0E1B2E]/25 bg-white text-[#0E1B2E]'
                }`}
              >
                <Heart
                  className={`h-3.5 w-3.5 ${favourites.includes(activeModalSite.id) ? 'fill-current' : ''}`}
                  aria-hidden="true"
                />
                <span>
                  {favourites.includes(activeModalSite.id) ? 'Saved in Favourites' : 'Add to Favourites'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
