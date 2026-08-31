import React, { useState } from 'react';
import { Calendar, MapPin, Users, Check, Plus } from 'lucide-react';
import { SKETCH_RADIUS } from '../config/theme';

export default function EventsSection({ events, joinedEventIds, onToggleJoinEvent }) {
  const [selectedFilter, setSelectedFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'Tous les événements' },
    { id: 'gaming', label: 'Gaming & E-Sport' },
    { id: 'anime', label: 'Manga / Anime & Projections' },
    { id: 'cosplay', label: 'Cosplay & Création' },
  ];

  const visibleEvents =
    selectedFilter === 'all'
      ? events
      : events.filter((evt) => evt.poleId === selectedFilter);

  return (
    <section id="events" className="py-20 px-6 max-w-5xl mx-auto border-t-2 border-dashed border-pencil/40">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <span
            style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
            className="inline-block bg-postit border-2 border-pencil px-4 py-1 text-base shadow-sketch-sm -rotate-1 mb-2"
          >
            Agenda du Semestre
          </span>
          <h2 className="text-4xl md:text-5xl text-pencil">
            Planning des <span className="text-ballpoint">Événements</span> & Projections
          </h2>
        </div>

        {/* Filtres par pôle */}
        <div className="flex flex-wrap gap-2.5">
          {filters.map((f) => {
            const active = selectedFilter === f.id;
            return (
              <button
                key={f.id}
                onClick={() => setSelectedFilter(f.id)}
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className={`px-4 py-2 text-base border-2 border-pencil transition-transform duration-100 ${
                  active
                    ? 'bg-pencil text-paper shadow-sketch-sm -rotate-1 font-bold'
                    : 'bg-white text-pencil hover:bg-postit'
                }`}
              >
                {f.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grille des événements */}
      <div className="grid md:grid-cols-2 gap-8">
        {visibleEvents.map((evt, idx) => {
          const isJoined = joinedEventIds.includes(evt.id);
          const currentSpots = evt.takenSpots + (isJoined ? 1 : 0);
          const remaining = Math.max(0, evt.maxSpots - currentSpots);

          return (
            <article
              key={evt.id}
              style={{ borderRadius: SKETCH_RADIUS.wobblyCard }}
              className={`bg-white border-[3px] border-pencil shadow-sketch p-6 flex flex-col justify-between transition-transform duration-100 hover:shadow-sketch-lg ${
                idx % 2 === 0 ? 'hover:-rotate-1' : 'hover:rotate-1'
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span
                    style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
                    className="bg-erased border-2 border-pencil px-3 py-0.5 text-sm font-bold"
                  >
                    {evt.pole}
                  </span>
                  <span className="text-sm font-bold text-marker">
                    {remaining > 0 ? `${remaining} places restantes` : 'Complet !'}
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl text-pencil mb-2 leading-snug">{evt.title}</h3>
                <p className="text-base md:text-lg text-pencil/85 mb-4">{evt.description}</p>

                <div className="space-y-1.5 text-base bg-paper border-2 border-dashed border-pencil/40 p-3.5 mb-5">
                  <p className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-ballpoint shrink-0" strokeWidth={2.5} />
                    <span>
                      <strong>{evt.date}</strong> à {evt.time}
                    </span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-marker shrink-0" strokeWidth={2.5} />
                    <span>{evt.location}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="w-4 h-4 text-pencil shrink-0" strokeWidth={2.5} />
                    <span>
                      <strong>{currentSpots}</strong> / {evt.maxSpots} participants inscrits
                    </span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => onToggleJoinEvent(evt.id)}
                disabled={!isJoined && remaining === 0}
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className={`w-full py-3 px-5 text-lg font-bold border-[3px] border-pencil flex items-center justify-center gap-2 transition-transform duration-100 ${
                  isJoined
                    ? 'bg-ballpoint text-white shadow-sketch-sm translate-x-[2px] translate-y-[2px]'
                    : 'btn-sketch'
                }`}
              >
                {isJoined ? (
                  <>
                    <Check className="w-5 h-5" strokeWidth={3} />
                    <span>Inscrit ! (Cliquer pour annuler)</span>
                  </>
                ) : (
                  <>
                    <Plus className="w-5 h-5" strokeWidth={3} />
                    <span>Je participe</span>
                  </>
                )}
              </button>
            </article>
          );
        })}
      </div>
    </section>
  );
}