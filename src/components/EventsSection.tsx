import { useState } from 'react';
import { Calendar, ExternalLink, MapPin, PlayCircle, X } from 'lucide-react';
import { CULTURAL_EVENTS } from '../data/heritageData';
import { CulturalEvent, ModelKey } from '../types';
import { HeritageImage } from './HeritageImage';

interface EventsSectionProps {
  onLocateEventOnMap: (event: CulturalEvent) => void;
  onOpenRelatedSite: (siteId: ModelKey) => void;
}

export function EventsSection({ onLocateEventOnMap, onOpenRelatedSite }: EventsSectionProps) {
  const [selectedEvent, setSelectedEvent] = useState<CulturalEvent | null>(null);

  return (
    <section
      id="events"
      className="border-t border-[#0E1B2E]/10 bg-[#EFEAE0] py-20 sm:py-24"
      aria-labelledby="events-heading"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="mb-12 max-w-2xl">
          <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
            Living Intangible Heritage
          </p>
          <h2
            id="events-heading"
            className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E] sm:text-4xl lg:text-[42px]"
          >
            Featured Cultural Events
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#434D5B] sm:text-base">
            Two celebrated annual festivals that sustain India’s classical performance, artisanal
            craft guilds, and royal ceremonial heritage.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {CULTURAL_EVENTS.map((ev) => (
            <article
              key={ev.id}
              className="flex flex-col border border-[#0E1B2E]/15 bg-white"
            >
              <HeritageImage
                src={ev.image}
                alt={ev.imageAlt}
                fallbackTitle={ev.name}
                className="aspect-[16/9] w-full"
              />
              <div className="flex flex-1 flex-col p-6 sm:p-8">
                <p className="text-xs text-[#566070]">
                  {ev.state} · {ev.city} · {ev.season}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-semibold text-[#0E1B2E]">
                  {ev.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#374151]">
                  {ev.description}
                </p>

                <div className="mt-5 border-t border-[#0E1B2E]/10 pt-4">
                  <p className="text-xs font-semibold tracking-wider text-[#6E2428] uppercase">
                    Cultural Significance
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#434D5B]">
                    {ev.culturalSignificance}
                  </p>
                </div>

                {/* Video References */}
                <div className="mt-5 border-t border-[#0E1B2E]/10 pt-4">
                  <p className="mb-2.5 text-xs font-semibold tracking-wider text-[#0E1B2E] uppercase">
                    Documentary Videos
                  </p>
                  <div className="space-y-2">
                    {ev.videos.map((vid) => (
                      <a
                        key={vid.title}
                        href={vid.watchUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-start justify-between gap-3 border border-[#0E1B2E]/12 bg-[#F7F4EE] p-3 text-left transition-colors hover:border-[#B38A3C]"
                      >
                        <div className="flex items-start gap-2.5">
                          <PlayCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#6E2428]" aria-hidden="true" />
                          <div>
                            <p className="text-xs font-semibold text-[#0E1B2E]">{vid.title}</p>
                            <p className="mt-0.5 text-[11px] text-[#566070]">{vid.channel}</p>
                          </div>
                        </div>
                        <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#566070]" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSelectedEvent(ev)}
                    className="inline-flex min-h-[42px] cursor-pointer items-center justify-center bg-[#0E1B2E] px-5 py-2 text-xs font-medium text-[#F7F4EE] transition-colors hover:bg-[#172B47] whitespace-nowrap shrink-0"
                  >
                    Explore Event
                  </button>
                  <button
                    type="button"
                    onClick={() => onLocateEventOnMap(ev)}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 border border-[#0E1B2E]/25 bg-white px-4 py-2 text-xs font-medium text-[#0E1B2E] transition-colors hover:border-[#0E1B2E] whitespace-nowrap shrink-0"
                  >
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Show on Map</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onOpenRelatedSite(ev.relatedSiteId)}
                    className="cursor-pointer text-xs font-medium text-[#6E2428] underline underline-offset-4 hover:text-[#0E1B2E] whitespace-nowrap shrink-0"
                  >
                    Related Heritage Site
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Event Details Modal */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0E1B2E]/75 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto border border-[#D4B062]/40 bg-[#F7F4EE] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#0E1B2E]/15 pb-4">
              <div>
                <p className="text-xs font-medium tracking-widest text-[#6E2428] uppercase">
                  Cultural Event Dossier
                </p>
                <h3 id="event-modal-title" className="mt-1 font-serif text-3xl font-semibold text-[#0E1B2E]">
                  {selectedEvent.name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEvent(null)}
                className="cursor-pointer border border-[#0E1B2E]/20 bg-white p-2 text-[#0E1B2E] hover:border-[#0E1B2E]"
                aria-label="Close event dialog"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <HeritageImage
              src={selectedEvent.image}
              alt={selectedEvent.imageAlt}
              fallbackTitle={selectedEvent.name}
              className="mt-5 aspect-[16/9] w-full border border-[#0E1B2E]/10"
            />

            <div className="mt-5 grid grid-cols-1 gap-4 text-sm sm:grid-cols-2">
              <div className="flex items-start gap-2">
                <Calendar className="mt-0.5 h-4 w-4 shrink-0 text-[#6E2428]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#566070]">Season & Duration</p>
                  <p className="font-medium text-[#0E1B2E]">{selectedEvent.season}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#6E2428]" aria-hidden="true" />
                <div>
                  <p className="text-xs text-[#566070]">Venue</p>
                  <p className="font-medium text-[#0E1B2E]">{selectedEvent.locationLabel}</p>
                </div>
              </div>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[#374151]">
              {selectedEvent.culturalSignificance}
            </p>

            <div className="mt-5">
              <h4 className="text-xs font-semibold tracking-wider text-[#0E1B2E] uppercase">
                Signature Traditions
              </h4>
              <ul className="mt-2 space-y-1.5 text-sm text-[#374151]">
                {selectedEvent.traditions.map((tr) => (
                  <li key={tr} className="flex items-start gap-2">
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#B38A3C]" aria-hidden="true" />
                    <span>{tr}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#0E1B2E]/15 pt-5">
              <button
                type="button"
                onClick={() => {
                  onLocateEventOnMap(selectedEvent);
                  setSelectedEvent(null);
                }}
                className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 bg-[#0E1B2E] px-5 py-2 text-xs font-medium text-white hover:bg-[#172B47]"
              >
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>View Venue on Map</span>
              </button>
              <a
                href={selectedEvent.officialLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 border border-[#0E1B2E]/25 bg-white px-4 py-2 text-xs font-medium text-[#0E1B2E] hover:border-[#0E1B2E]"
              >
                <span>{selectedEvent.officialLink.label}</span>
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
