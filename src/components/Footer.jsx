import React from 'react';
import { Sparkles, ExternalLink, MapPin, Phone } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';

export default function Footer() {
  return (
    <footer className="mt-16 border-t-[3px] border-pencil bg-white">
      <div className="max-w-5xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-marker" strokeWidth={2.5} />
            <span className="font-heading text-2xl">
              OTAKU <span className="text-marker">ESGIS</span>
            </span>
          </div>
          <p className="text-base text-pencil/80 leading-relaxed">
            Portail communautaire officiel des passionnés de culture japonaise, e-sport et cosplay
            du campus ESGIS Cotonou.
          </p>
        </div>

        <div className="space-y-2">
          <h4 className="text-xl underline decoration-wavy decoration-marker underline-offset-4 mb-3">
            Navigation Carnet
          </h4>
          <ul className="space-y-1.5 text-base">
            <li>
              <a href="#poles" className="hover:line-through hover:text-marker">
                Les 3 Pôles du Club
              </a>
            </li>
            <li>
              <a href="#events" className="hover:line-through hover:text-marker">
                Planning & Tournois
              </a>
            </li>
            <li>
              <a href="#quiz" className="hover:line-through hover:text-marker">
                Quiz : Quel Otaku es-tu ?
              </a>
            </li>
            <li>
              <a href="#adhesion" className="hover:line-through hover:text-marker">
                Carte de Membre (2 000 FCFA)
              </a>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5">
          <h4 className="text-xl underline decoration-wavy decoration-ballpoint underline-offset-4 mb-3">
            Contact & Bureau
          </h4>
          <p className="flex items-center gap-2 text-base">
            <MapPin className="w-4 h-4 text-marker shrink-0" strokeWidth={2.5} />
            <span>{CLUB_INFO.school}</span>
          </p>
          <p className="flex items-center gap-2 text-base">
            <Phone className="w-4 h-4 text-ballpoint shrink-0" strokeWidth={2.5} />
            <span>Trésorerie / WhatsApp : +{CLUB_INFO.whatsappTreasurerNumber}</span>
          </p>
          <a
            href={CLUB_INFO.whatsappCommunityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-base font-bold text-ballpoint hover:text-marker pt-1"
          >
            <span>Rejoindre la communauté WhatsApp</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>

      <div className="border-t-2 border-dashed border-pencil/30 py-4 px-6 text-center text-sm text-pencil/75">
        © {new Date().getFullYear()} {CLUB_INFO.name} • Conçu & développé par{' '}
        <strong>Lorie (@lorithub)</strong> — L3 Architecture Logicielle
      </div>
    </footer>
  );
}