import React from 'react';
import { Flame, Users, Calendar, Award, ArrowRight } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { SKETCH_RADIUS } from '../config/theme';

export default function Hero({ totalParticipantsCount }) {
  const stats = [
    { label: 'Pôles Actifs', value: '03', icon: Flame, bg: 'bg-postit' },
    { label: 'Campus', value: 'ESGIS', icon: Award, bg: 'bg-white' },
    { label: 'Adhésion / An', value: '2 000 F', icon: Users, bg: 'bg-postit' },
    { label: 'Events / Mois', value: '04+', icon: Calendar, bg: 'bg-white' },
  ];

  return (
    <section className="py-16 md:py-20 px-6 max-w-5xl mx-auto">
      <div className="grid md:grid-cols-2 gap-10 items-center">
        {/* Colonne Gauche : Titre & CTA */}
        <div className="space-y-6 relative">
          <div
            style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
            className="inline-block bg-postit border-2 border-pencil px-4 py-1.5 shadow-sketch-sm -rotate-1"
          >
            <span className="text-base md:text-lg font-bold">
              ★ Club Officiel Manga, Gaming & Cosplay — {CLUB_INFO.school}
            </span>
          </div>

          <h1 className="text-5xl md:text-6xl leading-[1.08] text-pencil">
            Le QG des{' '}
            <span className="text-marker underline decoration-wavy decoration-[3px] underline-offset-4">
              Otakus
            </span>{' '}
            & Gamers d&apos;ESGIS
            <span className="inline-block text-ballpoint rotate-12 ml-1">!</span>
          </h1>

          <p className="text-lg md:text-xl text-pencil/90 leading-relaxed">
            Cosplay fait-main, tournois e-sport survoltés et projections anime sur grand écran :
            rejoins la communauté étudiante la plus créative de Cotonou et obtiens ta carte de membre officielle.
          </p>

          <div className="flex flex-wrap items-center gap-4 pt-2 relative">
            <a
              href="#adhesion"
              className="btn-sketch px-7 py-3.5 text-lg md:text-2xl inline-flex items-center gap-2.5 font-bold"
            >
              <span>Devenir Membre</span>
              <ArrowRight className="w-5 h-5" strokeWidth={3} />
            </a>

            <a
              href="#quiz"
              className="btn-sketch-secondary px-6 py-3.5 text-lg md:text-xl inline-flex items-center gap-2"
            >
              <span>Faire le Quiz Otaku</span>
            </a>

            {/* Flèche SVG dessinée à la main vers le CTA (Desktop) */}
            <svg
              className="hidden md:block w-24 h-16 text-marker -mt-12 -ml-2 pointer-events-none"
              viewBox="0 0 120 80"
              fill="none"
            >
              <path
                d="M110 15 C 75 5, 45 25, 18 55"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="6 6"
                strokeLinecap="round"
              />
              <path
                d="M15 40 L16 58 L34 54"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
        </div>

        {/* Colonne Droite : Fiche Carnet de Croquis */}
        <div className="relative">
          {/* Cercle décoratif rebondissant (Desktop) */}
          <div
            style={{ borderRadius: SKETCH_RADIUS.wobblyCircle }}
            className="hidden md:flex animate-gentle-bounce absolute -top-6 -right-4 z-20 w-24 h-24 bg-marker text-white border-[3px] border-pencil shadow-sketch flex-col items-center justify-center text-center p-2"
          >
            <span className="font-heading text-xl leading-none">RECRU</span>
            <span className="text-sm leading-tight">2026-2027</span>
          </div>

          <div
            style={{ borderRadius: SKETCH_RADIUS.wobblyCard }}
            className="relative bg-white border-[3px] border-pencil shadow-sketch-lg p-6 md:p-8 rotate-1"
          >
            {/* Ruban adhésif */}
            <div className="sketch-tape" />

            {/* Repères d'angles façon cadre croquis */}
            <div className="border-2 border-dashed border-pencil/40 p-5 relative bg-paper/60">
              <div className="flex items-center justify-between border-b-2 border-pencil pb-3 mb-4">
                <span className="font-heading text-2xl text-ballpoint">CARNET DE BORD #01</span>
                <span className="bg-pencil text-paper px-2.5 py-0.5 text-sm rotate-2">
                  COTONOU • BJ
                </span>
              </div>

              <ul className="space-y-3 text-lg">
                <li className="flex items-start gap-2.5">
                  <span className="text-marker font-bold">✦</span>
                  <span>
                    <strong>3 Pôles spécialisés</strong> encadrés par des étudiants passionnés
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-ballpoint font-bold">✦</span>
                  <span>
                    <strong>Tournois, Projections & Ateliers</strong> chaque semaine sur le campus
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="text-marker font-bold">✦</span>
                  <span>
                    <strong>{totalParticipantsCount} réservations</strong> enregistrées sur les prochains events
                  </span>
                </li>
              </ul>

              <div className="mt-5 pt-3 border-t-2 border-dashed border-pencil/40 flex items-center justify-between text-base">
                <span>Présidence : <strong>Lorie (L3 AL)</strong></span>
                <span className="text-marker font-bold">Ouvert à tous !</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Grille des 4 Stats organiques */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16">
        {stats.map((stat, idx) => {
          const IconComponent = stat.icon;
          return (
            <div
              key={stat.label}
              style={{
                borderRadius: idx % 2 === 0 ? SKETCH_RADIUS.wobblyMd : SKETCH_RADIUS.wobblyCard,
              }}
              className={`${stat.bg} border-[3px] border-pencil shadow-sketch p-5 text-center transition-transform duration-100 hover:-rotate-1`}
            >
              <div
                style={{ borderRadius: SKETCH_RADIUS.wobblyCircle }}
                className="w-11 h-11 mx-auto mb-2 bg-paper border-2 border-pencil flex items-center justify-center"
              >
                <IconComponent className="w-5 h-5 text-pencil" strokeWidth={2.5} />
              </div>
              <div className="font-heading text-3xl md:text-4xl text-pencil">{stat.value}</div>
              <div className="text-base text-pencil/80">{stat.label}</div>
            </div>
          );
        })}
      </div>
    </section>
  );
}