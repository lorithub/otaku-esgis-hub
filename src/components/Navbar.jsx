import React, { useState } from 'react';
import { Menu, X, Sparkles, ExternalLink } from 'lucide-react';
import { CLUB_INFO } from '../data/clubData';
import { SKETCH_RADIUS } from '../config/theme';

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { label: 'Les 3 Pôles', href: '#poles' },
    { label: 'Planning & Events', href: '#events' },
    { label: 'Quiz Otaku', href: '#quiz' },
    { label: 'Adhésion & Carte', href: '#adhesion' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-paper/95 backdrop-blur-sm border-b-[3px] border-pencil">
      <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
        {/* Logo Carnet */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 group"
        >
          <span
            style={{ borderRadius: SKETCH_RADIUS.wobblyCircle }}
            className="w-11 h-11 bg-marker text-white border-[3px] border-pencil shadow-sketch-sm flex items-center justify-center group-hover:-rotate-6 transition-transform duration-100"
          >
            <Sparkles className="w-5 h-5" strokeWidth={2.5} />
          </span>
          <div>
            <span className="font-heading text-2xl md:text-3xl leading-none block text-pencil">
              OTAKU <span className="text-marker">ESGIS</span>
            </span>
            <span className="text-xs tracking-wider uppercase text-pencil/70 block">
              Cotonou • Carnet Officiel
            </span>
          </div>
        </a>

        {/* Liens Desktop */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-lg text-pencil hover:text-marker underline decoration-wavy decoration-2 decoration-transparent hover:decoration-marker underline-offset-4 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Bouton WhatsApp Communauté */}
        <div className="hidden md:block">
          <a
            href={CLUB_INFO.whatsappCommunityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sketch-secondary px-4 py-2 text-base inline-flex items-center gap-2 font-bold"
          >
            <span>QG WhatsApp</span>
            <ExternalLink className="w-4 h-4" strokeWidth={2.5} />
          </a>
        </div>

        {/* Bouton Burger Mobile */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden w-12 h-12 bg-white border-[3px] border-pencil shadow-sketch-sm flex items-center justify-center"
          style={{ borderRadius: SKETCH_RADIUS.wobbly }}
          aria-label="Menu"
        >
          {mobileOpen ? <X className="w-6 h-6" strokeWidth={2.5} /> : <Menu className="w-6 h-6" strokeWidth={2.5} />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="md:hidden bg-paper border-t-2 border-dashed border-pencil px-6 py-5 space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block text-xl py-1 hover:text-marker"
            >
              ✎ {link.label}
            </a>
          ))}
          <a
            href={CLUB_INFO.whatsappCommunityLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-sketch-secondary w-full py-3 text-center text-lg inline-flex items-center justify-center gap-2"
          >
            <span>Rejoindre le groupe WhatsApp</span>
            <ExternalLink className="w-4 h-4" strokeWidth={2.5} />
          </a>
        </div>
      )}
    </header>
  );
}