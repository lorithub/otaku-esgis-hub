import React, { useState } from 'react';
import { Scissors, Gamepad2, Tv, Clock, UserCheck, CheckCircle2 } from 'lucide-react';
import { POLES } from '../data/clubData';
import { SKETCH_RADIUS } from '../config/theme';

const POLE_ICONS = {
  cosplay: Scissors,
  gaming: Gamepad2,
  anime: Tv,
};

export default function PolesSection({ onSelectPoleForMembership }) {
  const [activePoleId, setActivePoleId] = useState('cosplay');

  return (
    <section id="poles" className="py-20 px-6 max-w-5xl mx-auto border-t-2 border-dashed border-pencil/40">
      <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
        <span
          style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
          className="inline-block bg-ballpoint text-white border-2 border-pencil px-4 py-1 text-base shadow-sketch-sm rotate-1"
        >
          Organisation du Club
        </span>
        <h2 className="text-4xl md:text-5xl text-pencil">
          Nos <span className="text-marker">3 Pôles</span> d&apos;Activités
        </h2>
        <p className="text-lg md:text-xl text-pencil/85">
          Chaque membre peut explorer tous les ateliers et choisir un pôle principal pour
          participer à l&apos;organisation des événements ESGIS.
        </p>
      </div>

      {/* Cartes des 3 pôles */}
      <div className="grid md:grid-cols-3 gap-8">
        {POLES.map((pole, index) => {
          const IconComponent = POLE_ICONS[pole.id] || Scissors;
          const isSelected = activePoleId === pole.id;

          return (
            <div
              key={pole.id}
              onClick={() => setActivePoleId(pole.id)}
              style={{
                borderRadius: SKETCH_RADIUS.wobblyMd,
                backgroundColor: pole.bgPostit,
              }}
              className={`relative cursor-pointer border-[3px] border-pencil p-6 flex flex-col justify-between transition-transform duration-100 ${
                index === 1 ? 'md:-rotate-1' : 'rotate-1'
              } hover:rotate-0 ${
                isSelected ? 'shadow-sketch-lg ring-4 ring-marker/25' : 'shadow-sketch'
              }`}
            >
              {/* Décoration alternée : Punaise rouge ou Ruban adhésif */}
              {index === 1 ? <div className="sketch-tack" /> : <div className="sketch-tape" />}

              <div>
                <div className="flex items-center justify-between gap-2 mb-4 pt-2">
                  <span
                    style={{
                      borderRadius: SKETCH_RADIUS.wobblyPill,
                      backgroundColor: pole.color,
                    }}
                    className="text-white text-xs font-bold px-3 py-1 border-2 border-pencil"
                  >
                    {pole.badge}
                  </span>

                  <span
                    style={{ borderRadius: SKETCH_RADIUS.wobblyCircle }}
                    className="w-11 h-11 bg-white border-2 border-pencil flex items-center justify-center shadow-sketch-sm"
                  >
                    <IconComponent className="w-5 h-5 text-pencil" strokeWidth={2.5} />
                  </span>
                </div>

                <h3 className="text-2xl md:text-3xl leading-snug mb-2 text-pencil">{pole.title}</h3>
                <p className="text-base md:text-lg text-pencil/85 mb-4 leading-relaxed">
                  {pole.summary}
                </p>

                <div className="space-y-2 border-t-2 border-dashed border-pencil/30 pt-3 mb-4 text-base">
                  <p className="flex items-center gap-2">
                    <UserCheck className="w-4 h-4 text-ballpoint shrink-0" strokeWidth={2.5} />
                    <span>{pole.lead}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-marker shrink-0" strokeWidth={2.5} />
                    <span>{pole.schedule}</span>
                  </p>
                </div>

                <ul className="space-y-2 mb-6">
                  {pole.activities.map((act) => (
                    <li key={act} className="flex items-start gap-2 text-base">
                      <CheckCircle2 className="w-4 h-4 text-pencil shrink-0 mt-1" strokeWidth={2.5} />
                      <span>{act}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href="#adhesion"
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectPoleForMembership(pole.shortName);
                }}
                className="btn-sketch w-full py-2.5 text-center text-lg font-bold block"
              >
                Rejoindre ce pôle →
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
}