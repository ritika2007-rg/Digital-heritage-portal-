import { FormEvent, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  ExternalLink,
  Heart,
  Info,
  Trash2,
} from 'lucide-react';
import { HERITAGE_SITES, REFERENCE_SOURCES } from '../data/heritageData';
import { INDIA_STATES_AND_UTS } from '../data/indiaDistricts';
import {
  ContributionSubmission,
  ContributionType,
  HeritageSite,
  ModelKey,
} from '../types';
import { HeritageImage } from './HeritageImage';

interface PreserveAndAboutProps {
  favourites: ModelKey[];
  recentlyViewed: ModelKey[];
  contributions: ContributionSubmission[];
  onToggleFavourite: (id: ModelKey) => void;
  onExploreSite: (site: HeritageSite) => void;
  onAddContribution: (entry: ContributionSubmission) => void;
  onDeleteContribution: (id: string) => void;
}

const CONTRIBUTION_TYPES: ContributionType[] = [
  'Heritage Location Suggestion',
  'Historical Information',
  'Conservation Suggestion',
];

export function PreserveAndAbout({
  favourites,
  recentlyViewed,
  contributions,
  onToggleFavourite,
  onExploreSite,
  onAddContribution,
  onDeleteContribution,
}: PreserveAndAboutProps) {
  const [type, setType] = useState<ContributionType>('Heritage Location Suggestion');
  const [contributorName, setContributorName] = useState('');
  const [email, setEmail] = useState('');
  const [siteName, setSiteName] = useState('');
  const [stateName, setStateName] = useState('Karnataka');
  const [districtName, setDistrictName] = useState('Mysuru');
  const [description, setDescription] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);

  const selectedStateEntry = INDIA_STATES_AND_UTS.find((s) => s.name === stateName);
  const stateDistricts = selectedStateEntry?.districts || [];

  const favouriteSites = HERITAGE_SITES.filter((s) => favourites.includes(s.id));
  const recentSites = recentlyViewed
    .map((id) => HERITAGE_SITES.find((s) => s.id === id))
    .filter((s): s is HeritageSite => Boolean(s));

  const handleStateChange = (newState: string) => {
    setStateName(newState);
    const obj = INDIA_STATES_AND_UTS.find((s) => s.name === newState);
    setDistrictName(obj?.districts[0] || '');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFormError(null);
    setSuccessMsg(null);

    if (contributorName.trim().length < 2) {
      setFormError('Please enter your name (at least 2 characters).');
      return;
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setFormError('Please enter a valid email address or leave the optional field blank.');
      return;
    }
    if (siteName.trim().length < 2) {
      setFormError('Please enter the heritage location or monument name.');
      return;
    }
    if (description.trim().length < 15) {
      setFormError('Please provide a detailed description (at least 15 characters).');
      return;
    }

    const newEntry: ContributionSubmission = {
      id: `contrib-${Date.now()}`,
      type,
      contributorName: contributorName.trim(),
      email: email.trim(),
      siteName: siteName.trim(),
      state: stateName,
      district: districtName,
      description: description.trim(),
      submittedAt: new Date().toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      }),
    };

    onAddContribution(newEntry);
    setContributorName('');
    setEmail('');
    setSiteName('');
    setDescription('');
    setSuccessMsg(
      'Your contribution has been saved locally in this browser (LocalStorage demo storage).'
    );
  };

  return (
    <>
      {/* SECTION 11: FAVOURITES & RECENTLY VIEWED */}
      <section
        id="favourites"
        className="border-t border-[#0E1B2E]/10 bg-[#EFEAE0] py-20 sm:py-24"
        aria-labelledby="favourites-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
              Personal Collection (LocalStorage)
            </p>
            <h2
              id="favourites-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl lg:text-[42px]"
            >
              Favourites & Recently Viewed
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#434D5B]">
              Saved heritage locations and your viewing history persist across browser refreshes
              using local browser storage.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Favourites */}
            <div className="lg:col-span-7">
              <div className="mb-4 flex items-center gap-2 border-b border-[#0E1B2E]/15 pb-2.5">
                <Heart className="h-4 w-4 text-[#6E2428]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-[#0E1B2E]">
                  Saved Favourites ({favouriteSites.length})
                </h3>
              </div>

              {favouriteSites.length === 0 ? (
                <div className="border border-[#0E1B2E]/12 bg-white p-8 text-center">
                  <p className="text-sm text-[#434D5B]">
                    You haven’t saved any heritage locations yet. Click <span className="font-medium text-[#0E1B2E]">Save</span> on any site card to bookmark it here.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {favouriteSites.map((site) => (
                    <article key={site.id} className="border border-[#0E1B2E]/12 bg-white">
                      <HeritageImage
                        src={site.image}
                        alt={site.imageAlt}
                        fallbackTitle={site.name}
                        className="aspect-[16/10] w-full"
                      />
                      <div className="p-4">
                        <p className="text-xs text-[#566070]">
                          {site.district}, {site.state}
                        </p>
                        <h4 className="mt-1 font-serif text-xl font-semibold text-[#0E1B2E]">
                          {site.name}
                        </h4>
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => onExploreSite(site)}
                            className="cursor-pointer text-xs font-medium text-[#0E1B2E] underline underline-offset-4 hover:text-[#6E2428]"
                          >
                            Open Details
                          </button>
                          <button
                            type="button"
                            onClick={() => onToggleFavourite(site.id)}
                            className="cursor-pointer text-xs text-[#6E2428] hover:underline"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>

            {/* Recently Viewed */}
            <div className="lg:col-span-5">
              <div className="mb-4 flex items-center gap-2 border-b border-[#0E1B2E]/15 pb-2.5">
                <Clock className="h-4 w-4 text-[#0E1B2E]" aria-hidden="true" />
                <h3 className="font-serif text-2xl font-semibold text-[#0E1B2E]">
                  Recently Viewed ({recentSites.length})
                </h3>
              </div>

              {recentSites.length === 0 ? (
                <div className="border border-[#0E1B2E]/12 bg-white p-8 text-center">
                  <p className="text-sm text-[#434D5B]">
                    Sites you open in details, the 3D Explorer, Map, or Virtual Walk appear here
                    automatically.
                  </p>
                </div>
              ) : (
                <div className="divide-y divide-[#0E1B2E]/10 border border-[#0E1B2E]/12 bg-white">
                  {recentSites.map((site) => (
                    <button
                      key={site.id}
                      type="button"
                      onClick={() => onExploreSite(site)}
                      className="flex w-full cursor-pointer items-center gap-4 p-4 text-left transition-colors hover:bg-[#F7F4EE]"
                    >
                      <HeritageImage
                        src={site.image}
                        alt={site.imageAlt}
                        fallbackTitle={site.name}
                        className="h-14 w-20 shrink-0 border border-[#0E1B2E]/10"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate font-serif text-lg font-semibold text-[#0E1B2E]">
                          {site.name}
                        </p>
                        <p className="truncate text-xs text-[#566070]">
                          {site.district}, {site.state} · {site.category}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 10: PRESERVE HERITAGE (CONTRIBUTION FORM) */}
      <section
        id="preserve"
        className="border-t border-[#0E1B2E]/10 bg-[#F7F4EE] py-20 sm:py-24"
        aria-labelledby="preserve-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="mb-10 max-w-2xl">
            <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
              Community Stewardship
            </p>
            <h2
              id="preserve-heading"
              className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl lg:text-[42px]"
            >
              Preserve Heritage — Contribute a Record
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#434D5B] sm:text-base">
              Submit a new heritage location suggestion, historical note, or conservation idea.
            </p>
            <div className="mt-4 flex items-start gap-2.5 border border-[#B38A3C]/45 bg-[#B38A3C]/10 px-4 py-3 text-xs leading-relaxed text-[#1D2430]">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#6E2428]" aria-hidden="true" />
              <p>
                <strong>Local Demo Storage Notice:</strong> Contributions submitted here are saved
                only in your browser’s <code>localStorage</code> for live academic demonstration.
                They are not transmitted to a shared online database or visible to other visitors.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Validated Form */}
            <form
              onSubmit={handleSubmit}
              className="border border-[#0E1B2E]/15 bg-white p-6 sm:p-8 lg:col-span-7"
              noValidate
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label htmlFor="contrib-type" className="mb-1.5 block text-xs font-semibold text-[#0E1B2E]">
                    Contribution Type *
                  </label>
                  <select
                    id="contrib-type"
                    value={type}
                    onChange={(e) => setType(e.target.value as ContributionType)}
                    className="min-h-[44px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E]"
                  >
                    {CONTRIBUTION_TYPES.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contrib-name" className="mb-1.5 block text-xs font-semibold text-[#0E1B2E]">
                    Your Name *
                  </label>
                  <input
                    id="contrib-name"
                    type="text"
                    required
                    value={contributorName}
                    onChange={(e) => setContributorName(e.target.value)}
                    placeholder="e.g., Ananya Kulkarni"
                    className="min-h-[44px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E]"
                  />
                </div>

                <div>
                  <label htmlFor="contrib-email" className="mb-1.5 block text-xs font-semibold text-[#0E1B2E]">
                    Email (Optional)
                  </label>
                  <input
                    id="contrib-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@example.edu"
                    className="min-h-[44px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contrib-site" className="mb-1.5 block text-xs font-semibold text-[#0E1B2E]">
                    Heritage Site Name *
                  </label>
                  <input
                    id="contrib-site"
                    type="text"
                    required
                    value={siteName}
                    onChange={(e) => setSiteName(e.target.value)}
                    placeholder="e.g., Hampi Vittala Temple"
                    className="min-h-[44px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E]"
                  />
                </div>

                <div>
                  <label htmlFor="contrib-state" className="mb-1.5 block text-xs font-semibold text-[#0E1B2E]">
                    State / Union Territory *
                  </label>
                  <select
                    id="contrib-state"
                    value={stateName}
                    onChange={(e) => handleStateChange(e.target.value)}
                    className="min-h-[44px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E]"
                  >
                    {INDIA_STATES_AND_UTS.map((s) => (
                      <option key={s.name} value={s.name}>
                        {s.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contrib-district" className="mb-1.5 block text-xs font-semibold text-[#0E1B2E]">
                    District *
                  </label>
                  <select
                    id="contrib-district"
                    value={districtName}
                    onChange={(e) => setDistrictName(e.target.value)}
                    className="min-h-[44px] w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2 text-sm text-[#0E1B2E]"
                  >
                    {stateDistricts.map((d) => (
                      <option key={d} value={d}>
                        {d}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label htmlFor="contrib-desc" className="mb-1.5 block text-xs font-semibold text-[#0E1B2E]">
                    Description / Historical Note / Conservation Suggestion *
                  </label>
                  <textarea
                    id="contrib-desc"
                    rows={4}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Describe the site's historical context, architectural value, or recommended conservation measure…"
                    className="w-full border border-[#0E1B2E]/25 bg-[#F7F4EE] px-3 py-2.5 text-sm text-[#0E1B2E]"
                  />
                </div>
              </div>

              {formError && (
                <p
                  role="alert"
                  className="mt-4 border border-[#6E2428]/40 bg-[#6E2428]/10 px-4 py-2.5 text-xs font-medium text-[#6E2428]"
                >
                  {formError}
                </p>
              )}

              {successMsg && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 border border-emerald-700/30 bg-emerald-50 px-4 py-2.5 text-xs font-medium text-emerald-900"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>{successMsg}</span>
                </div>
              )}

              <button
                type="submit"
                className="mt-6 min-h-[44px] w-full cursor-pointer bg-[#0E1B2E] px-6 py-2.5 text-sm font-medium text-[#F7F4EE] transition-colors hover:bg-[#172B47] sm:w-auto"
              >
                Save Demo Contribution
              </button>
            </form>

            {/* Saved Demo Submissions */}
            <div className="lg:col-span-5">
              <div className="border border-[#0E1B2E]/15 bg-white p-6">
                <h3 className="font-serif text-2xl font-semibold text-[#0E1B2E]">
                  Saved Local Submissions ({contributions.length})
                </h3>
                <p className="mt-1 text-xs text-[#566070]">
                  Stored in your browser’s localStorage across page reloads.
                </p>

                {contributions.length === 0 ? (
                  <div className="mt-6 border border-[#0E1B2E]/10 bg-[#F7F4EE] p-6 text-center text-xs text-[#566070]">
                    No local demo submissions yet. Use the form to add one.
                  </div>
                ) : (
                  <div className="mt-5 max-h-[420px] space-y-3 overflow-y-auto pr-1">
                    {contributions.map((item) => (
                      <article
                        key={item.id}
                        className="border border-[#0E1B2E]/12 bg-[#F7F4EE] p-4 text-xs"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="font-medium text-[#6E2428]">{item.type}</p>
                            <h4 className="mt-0.5 font-serif text-lg font-semibold text-[#0E1B2E]">
                              {item.siteName}
                            </h4>
                            <p className="text-[#566070]">
                              {item.district}, {item.state}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => onDeleteContribution(item.id)}
                            className="cursor-pointer p-1.5 text-[#566070] hover:text-[#6E2428]"
                            aria-label={`Delete submission for ${item.siteName}`}
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                        <p className="mt-2 leading-relaxed text-[#2D3644]">{item.description}</p>
                        <p className="mt-2 text-[11px] text-[#566070]">
                          Submitted by {item.contributorName} · {item.submittedAt}
                        </p>
                      </article>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 12: ABOUT & REFERENCES */}
      <section
        id="about"
        className="border-t border-[#0E1B2E]/10 bg-white py-20 sm:py-24"
        aria-labelledby="about-heading"
      >
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
                Academic Project Overview
              </p>
              <h2
                id="about-heading"
                className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl"
              >
                About the Digital Heritage Portal
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#374151] sm:text-base">
                The Digital Heritage Portal is a college-level engineering web application designed
                to make India’s architectural, spiritual, and natural heritage accessible through
                interactive mapping, real-time 3D visualization, structured geographic discovery,
                and curated archival documentation.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                    Core Objectives
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#434D5B]">
                    <li>· Structured State → District → Heritage navigation</li>
                    <li>· Verified key-free cartography and Google Maps directions</li>
                    <li>· Interactive browser-based 3D monument inspection</li>
                    <li>· Guided virtual tours and event documentation</li>
                  </ul>
                </div>
                <div>
                  <h3 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                    Technology Stack
                  </h3>
                  <ul className="mt-2 space-y-1.5 text-sm text-[#434D5B]">
                    <li>· React 19, TypeScript & Vite</li>
                    <li>· Tailwind CSS v4 (Heritage Editorial Theme)</li>
                    <li>· Three.js WebGL with OrbitControls & PBR textures</li>
                    <li>· Leaflet + OpenStreetMap (no API key) & Google Maps links</li>
                    <li>· Browser LocalStorage persistence</li>
                  </ul>
                </div>
              </div>

              <div className="mt-8 border-t border-[#0E1B2E]/12 pt-5">
                <h3 className="font-serif text-xl font-semibold text-[#0E1B2E]">
                  Project Limitations & Transparency
                </h3>
                <ul className="mt-2 space-y-1.5 text-sm leading-relaxed text-[#434D5B]">
                  <li>
                    · <strong>Dataset Scope:</strong> All 28 states and 8 union territories with
                    districts are indexed; initial documented monuments cover Karnataka and Uttar
                    Pradesh as a curated baseline.
                  </li>
                  <li>
                    · <strong>3D Models:</strong> Monuments are procedural multi-part illustrative
                    models built in Three.js rather than LiDAR/photogrammetric laser scans.
                  </li>
                  <li>
                    · <strong>Virtual Walks:</strong> Tours are high-resolution image-based guided
                    walks rather than 360° equirectangular street captures.
                  </li>
                  <li>
                    · <strong>Persistence:</strong> Favourites, recently viewed history, and demo
                    contributions use browser <code>localStorage</code> rather than a shared backend database.
                  </li>
                </ul>
              </div>
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
                Verified Bibliography
              </p>
              <h3 className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E]">
                Reference Sources
              </h3>
              <p className="mt-2 text-sm text-[#434D5B]">
                Historical descriptions, architectural notes, and visiting details are sourced from
                recognized governmental and international heritage authorities.
              </p>

              <div className="mt-6 divide-y divide-[#0E1B2E]/12 border-t border-b border-[#0E1B2E]/15">
                {REFERENCE_SOURCES.map((ref) => (
                  <div key={ref.url} className="py-4">
                    <a
                      href={ref.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-1.5 font-serif text-lg font-semibold text-[#0E1B2E] hover:text-[#6E2428]"
                    >
                      <span>{ref.title}</span>
                      <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-70 transition-opacity group-hover:opacity-100" aria-hidden="true" />
                    </a>
                    <p className="mt-0.5 text-xs font-medium text-[#566070]">{ref.organization}</p>
                    <p className="mt-1 text-xs text-[#434D5B]">{ref.scope}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
