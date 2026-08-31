import React, { useState, useEffect, useRef } from 'react';
import {
  CreditCard,
  Send,
  Download,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Sparkles,
  Lock,
} from 'lucide-react';
import { CLUB_INFO, POLES } from '../data/clubData';
import { SKETCH_RADIUS } from '../config/theme';

export default function MembershipSection({ preselectedPole, memberCard, setMemberCard }) {
  const [fullName, setFullName] = useState(memberCard?.fullName || '');
  const [pseudo, setPseudo] = useState(memberCard?.pseudo || '');
  const [schoolType, setSchoolType] = useState(memberCard?.schoolType || 'ESGIS Cotonou');
  const [customSchool, setCustomSchool] = useState(memberCard?.customSchool || '');
  const [levelTrack, setLevelTrack] = useState(memberCard?.levelTrack || 'L1 Architecture Logicielle');
  const [pole, setPole] = useState(preselectedPole || memberCard?.pole || POLES[0].shortName);
  const [paymentRef, setPaymentRef] = useState(memberCard?.paymentRef || '');
  const [isPaidDeclared, setIsPaidDeclared] = useState(memberCard?.isPaidDeclared || false);
  const [copiedNumber, setCopiedNumber] = useState(false);

  const canvasRef = useRef(null);

  useEffect(() => {
    if (preselectedPole) {
      setPole(preselectedPole);
    }
  }, [preselectedPole]);

  const resolvedSchool =
    schoolType === 'Autre école / université'
      ? customSchool.trim() || 'Établissement externe'
      : 'ESGIS Cotonou';

  const handleCopyNumber = () => {
    navigator.clipboard.writeText(CLUB_INFO.whatsappTreasurerNumber);
    setCopiedNumber(true);
    setTimeout(() => setCopiedNumber(false), 2500);
  };

  const handleGenerateCard = (e) => {
    e.preventDefault();
    const memberId =
      memberCard?.memberId ||
      `OTK-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`;

    const newCard = {
      memberId,
      fullName: fullName.trim(),
      pseudo: pseudo.trim() || fullName.trim().split(' ')[0],
      schoolType,
      customSchool: customSchool.trim(),
      resolvedSchool,
      levelTrack: levelTrack.trim(),
      pole,
      paymentRef: paymentRef.trim(),
      isPaidDeclared,
      createdAt: new Date().toLocaleDateString('fr-FR'),
    };

    setMemberCard(newCard);
  };

  // Génération PNG téléchargeable de la carte de membre via Canvas HTML5
  const handleDownloadCardPNG = () => {
    if (!memberCard || !memberCard.isPaidDeclared) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const w = 900;
    const h = 540;
    canvas.width = w;
    canvas.height = h;

    // Fond papier chaud
    ctx.fillStyle = '#fdfbf7';
    ctx.fillRect(0, 0, w, h);

    // Points papier
    ctx.fillStyle = '#e5e0d8';
    for (let x = 20; x < w; x += 24) {
      for (let y = 20; y < h; y += 24) {
        ctx.beginPath();
        ctx.arc(x, y, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Ombre dure + Cadre principal
    ctx.fillStyle = '#2d2d2d';
    ctx.fillRect(36, 36, w - 60, h - 60);
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(24, 24, w - 60, h - 60);
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#2d2d2d';
    ctx.strokeRect(24, 24, w - 60, h - 60);

    // Bandeau rouge supérieur
    ctx.fillStyle = '#ff4d4d';
    ctx.fillRect(27, 27, w - 66, 95);
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(24, 122);
    ctx.lineTo(w - 36, 122);
    ctx.stroke();

    // Titre carte
    ctx.fillStyle = '#ffffff';
    ctx.font = 'bold 40px sans-serif';
    ctx.fillText('CARTE OFFICIELLE — OTAKU ESGIS', 52, 88);

    // Matricule
    ctx.fillStyle = '#fff9c4';
    ctx.fillRect(w - 270, 48, 205, 50);
    ctx.strokeRect(w - 270, 48, 205, 50);
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 22px monospace';
    ctx.fillText(memberCard.memberId, w - 252, 80);

    // Informations du membre
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 34px sans-serif';
    ctx.fillText(memberCard.fullName.toUpperCase(), 56, 190);

    ctx.fillStyle = '#2d5da1';
    ctx.font = 'bold 26px sans-serif';
    ctx.fillText(`Pseudo : @${memberCard.pseudo}`, 56, 235);

    ctx.fillStyle = '#2d2d2d';
    ctx.font = '24px sans-serif';
    ctx.fillText(`Établissement : ${memberCard.resolvedSchool}`, 56, 290);
    ctx.fillText(`Filière / Niveau : ${memberCard.levelTrack}`, 56, 332);
    ctx.fillText(`Pôle choisi : ${memberCard.pole}`, 56, 374);

    // Tampon Cotisation Payée
    ctx.save();
    ctx.translate(680, 320);
    ctx.rotate(-0.12);
    ctx.fillStyle = '#fff9c4';
    ctx.fillRect(-130, -55, 260, 110);
    ctx.lineWidth = 4;
    ctx.strokeStyle = '#ff4d4d';
    ctx.strokeRect(-130, -55, 260, 110);
    ctx.fillStyle = '#ff4d4d';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('ADHÉSION VALIDÉE', -112, -10);
    ctx.fillStyle = '#2d2d2d';
    ctx.font = 'bold 20px sans-serif';
    ctx.fillText('2 000 FCFA • 2026-27', -105, 25);
    ctx.restore();

    // Footer carte
    ctx.fillStyle = '#2d2d2d';
    ctx.font = '18px monospace';
    ctx.fillText(`Délivrée le ${memberCard.createdAt} • ESGIS Cotonou, Bénin`, 56, 465);

    const link = document.createElement('a');
    link.download = `Carte-Membre-Otaku-ESGIS-${memberCard.pseudo}.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  // Envoi candidature + preuve de paiement sur WhatsApp
  const handleSendWhatsApp = () => {
    if (!memberCard) return;
    const message = [
      `🎌 *CANDIDATURE MEMBRE — OTAKU ESGIS (${CLUB_INFO.academicYear})*`,
      `────────────────────`,
      `🆔 *Matricule :* ${memberCard.memberId}`,
      `👤 *Nom complet :* ${memberCard.fullName}`,
      `🏷️ *Pseudo Otaku :* @${memberCard.pseudo}`,
      `🏫 *École :* ${memberCard.resolvedSchool}`,
      `🎓 *Filière / Niveau :* ${memberCard.levelTrack}`,
      `🔥 *Pôle préféré :* ${memberCard.pole}`,
      `────────────────────`,
      `💰 *Frais d'adhésion (${CLUB_INFO.membershipFee} FCFA) :* ${
        memberCard.isPaidDeclared
          ? `✅ Envoyé au ${CLUB_INFO.whatsappTreasurerNumber}${
              memberCard.paymentRef ? ` (Réf: ${memberCard.paymentRef})` : ''
            }`
          : '⏳ En attente de transfert Mobile Money'
      }`,
      ``,
      `Je souhaite valider mon adhésion officielle au club Otaku ESGIS !`,
    ].join('\n');

    const url = `https://wa.me/${CLUB_INFO.whatsappTreasurerNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="adhesion"
      className="py-20 px-6 max-w-5xl mx-auto border-t-2 border-dashed border-pencil/40"
    >
      <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
        <span
          style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
          className="inline-block bg-postit border-2 border-pencil px-4 py-1 text-base shadow-sketch-sm rotate-1"
        >
          Recrutement Ouvert • Saison {CLUB_INFO.academicYear}
        </span>
        <h2 className="text-4xl md:text-5xl text-pencil">
          Rejoins le Club & Génère ta <span className="text-marker">Carte de Membre</span>
        </h2>
        <p className="text-lg md:text-xl text-pencil/85">
          L&apos;adhésion annuelle est fixée à <strong>2 000 FCFA</strong> : cette cotisation
          finance directement nos tournois e-sport, le matériel cosplay et les projections sur le campus.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-10 items-start">
        {/* Colonne Gauche : Formulaire + Bloc Paiement */}
        <form
          onSubmit={handleGenerateCard}
          style={{ borderRadius: SKETCH_RADIUS.wobblyCard }}
          className="relative bg-white border-[3px] border-pencil shadow-sketch-lg p-6 md:p-8 space-y-5"
        >
          <div className="sketch-tape" />

          <h3 className="text-2xl md:text-3xl text-pencil border-b-2 border-dashed border-pencil/30 pb-2">
            1. Fiche de Pré-inscription
          </h3>

          <div>
            <label className="block text-lg font-bold mb-1">Nom & Prénoms *</label>
            <input
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="Ex: Kossi Mensah"
              style={{ borderRadius: SKETCH_RADIUS.wobbly }}
              className="w-full bg-white border-2 border-pencil px-4 py-2.5 text-lg placeholder:text-pencil/40 focus:border-ballpoint focus:ring-2 focus:ring-ballpoint/20 focus:outline-none"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-lg font-bold mb-1">Pseudo Otaku / Gamer *</label>
              <input
                type="text"
                required
                value={pseudo}
                onChange={(e) => setPseudo(e.target.value)}
                placeholder="Ex: Uchiha_BJ"
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className="w-full bg-white border-2 border-pencil px-4 py-2.5 text-lg placeholder:text-pencil/40 focus:border-ballpoint focus:ring-2 focus:ring-ballpoint/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-lg font-bold mb-1">École / Campus *</label>
              <select
                value={schoolType}
                onChange={(e) => setSchoolType(e.target.value)}
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className="w-full bg-white border-2 border-pencil px-4 py-2.5 text-lg focus:border-ballpoint focus:ring-2 focus:ring-ballpoint/20 focus:outline-none"
              >
                <option value="ESGIS Cotonou">ESGIS Cotonou</option>
                <option value="Autre école / université">Autre école / université</option>
              </select>
            </div>
          </div>

          {schoolType === 'Autre école / université' && (
            <div>
              <label className="block text-lg font-bold mb-1">Nom de ton établissement *</label>
              <input
                type="text"
                required
                value={customSchool}
                onChange={(e) => setCustomSchool(e.target.value)}
                placeholder="Ex: UAC, IFRI, PIGIER, ESM..."
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className="w-full bg-white border-2 border-pencil px-4 py-2.5 text-lg placeholder:text-pencil/40 focus:border-ballpoint focus:ring-2 focus:ring-ballpoint/20 focus:outline-none"
              />
            </div>
          )}

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-lg font-bold mb-1">Filière & Niveau (L1-M2) *</label>
              <input
                type="text"
                required
                value={levelTrack}
                onChange={(e) => setLevelTrack(e.target.value)}
                placeholder="Ex: L2 IRT, L3 AL, M1..."
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className="w-full bg-white border-2 border-pencil px-4 py-2.5 text-lg placeholder:text-pencil/40 focus:border-ballpoint focus:ring-2 focus:ring-ballpoint/20 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-lg font-bold mb-1">Pôle préféré *</label>
              <select
                value={pole}
                onChange={(e) => setPole(e.target.value)}
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className="w-full bg-white border-2 border-pencil px-4 py-2.5 text-lg focus:border-ballpoint focus:ring-2 focus:ring-ballpoint/20 focus:outline-none"
              >
                {POLES.map((p) => (
                  <option key={p.id} value={p.shortName}>
                    {p.shortName}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Encadré Paiement Cotisation 2 000 FCFA */}
          <div
            style={{ borderRadius: SKETCH_RADIUS.wobblyMd }}
            className="bg-postit border-[3px] border-pencil p-4 space-y-3"
          >
            <div className="flex items-center justify-between">
              <span className="font-heading text-xl text-pencil flex items-center gap-2">
                <CreditCard className="w-5 h-5 text-marker" strokeWidth={2.5} />
                2. Cotisation Club : 2 000 FCFA
              </span>
              <span className="bg-marker text-white text-xs font-bold px-2.5 py-0.5 rotate-2">
                OBLIGATOIRE
              </span>
            </div>

            <p className="text-base text-pencil/90 leading-snug">
              Cette participation finance les lots des tournois, la location des projecteurs et le
              matériel des ateliers créatifs. Effectue le dépôt Mobile Money au numéro officiel :
            </p>

            <div className="flex items-center justify-between bg-white border-2 border-pencil px-3.5 py-2">
              <span className="font-heading text-xl tracking-wide text-ballpoint">
                +{CLUB_INFO.whatsappTreasurerNumber}
              </span>
              <button
                type="button"
                onClick={handleCopyNumber}
                className="inline-flex items-center gap-1.5 text-sm font-bold bg-erased hover:bg-pencil hover:text-white px-3 py-1 border-2 border-pencil transition-colors"
              >
                {copiedNumber ? (
                  <>
                    <Check className="w-4 h-4 text-green-700" />
                    <span>Copié !</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copier</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <label className="block text-base font-bold mb-1">
                ID / Référence de transaction (Optionnel)
              </label>
              <input
                type="text"
                value={paymentRef}
                onChange={(e) => setPaymentRef(e.target.value)}
                placeholder="Ex: MP261215.1042.A8921"
                style={{ borderRadius: SKETCH_RADIUS.wobbly }}
                className="w-full bg-white border-2 border-pencil px-3.5 py-2 text-base placeholder:text-pencil/40 focus:border-ballpoint focus:outline-none"
              />
            </div>

            <label className="flex items-start gap-2.5 cursor-pointer pt-1">
              <input
                type="checkbox"
                checked={isPaidDeclared}
                onChange={(e) => setIsPaidDeclared(e.target.checked)}
                className="mt-1 w-5 h-5 accent-marker border-2 border-pencil"
              />
              <span className="text-base font-bold leading-snug">
                J&apos;ai effectué le transfert de 2 000 FCFA au {CLUB_INFO.whatsappTreasurerNumber}{' '}
                (débloque le téléchargement de ma carte officielle).
              </span>
            </label>
          </div>

          <button type="submit" className="btn-sketch w-full py-3.5 text-xl font-bold">
            {memberCard ? 'Mettre à jour ma Carte de Membre' : 'Générer ma Carte de Membre'}
          </button>
        </form>

        {/* Colonne Droite : Aperçu Carte Virtuelle & Actions WhatsApp */}
        <div className="space-y-6">
          <div
            style={{ borderRadius: SKETCH_RADIUS.wobblyCard }}
            className="relative bg-white border-[3px] border-pencil shadow-sketch-lg p-6 md:p-7 -rotate-1"
          >
            <div className="sketch-tack" />

            {/* En-tête de la carte */}
            <div className="bg-marker text-white border-2 border-pencil p-4 -mx-2 mb-5 flex items-center justify-between">
              <div>
                <span className="text-xs uppercase tracking-widest block opacity-90">
                  Pass Membre Officiel
                </span>
                <h4 className="text-2xl leading-none">OTAKU ESGIS HUB</h4>
              </div>
              <span className="bg-postit text-pencil border-2 border-pencil px-3 py-1 text-sm font-bold rotate-2">
                {memberCard?.memberId || 'OTK-2026-XXXX'}
              </span>
            </div>

            {/* Détails du membre */}
            <div className="space-y-3 text-lg">
              <div className="flex justify-between border-b-2 border-dashed border-pencil/25 pb-2">
                <span className="text-pencil/70">Membre :</span>
                <strong className="text-xl">
                  {memberCard?.fullName || fullName || 'Ton Nom Complet'}
                </strong>
              </div>

              <div className="flex justify-between border-b-2 border-dashed border-pencil/25 pb-2">
                <span className="text-pencil/70">Pseudo :</span>
                <strong className="text-ballpoint">
                  @{memberCard?.pseudo || pseudo || 'TonPseudo'}
                </strong>
              </div>

              <div className="flex justify-between border-b-2 border-dashed border-pencil/25 pb-2">
                <span className="text-pencil/70">École :</span>
                <strong>{memberCard?.resolvedSchool || resolvedSchool}</strong>
              </div>

              <div className="flex justify-between border-b-2 border-dashed border-pencil/25 pb-2">
                <span className="text-pencil/70">Filière / Niveau :</span>
                <strong>{memberCard?.levelTrack || levelTrack || 'L1 - M2'}</strong>
              </div>

              <div className="flex justify-between items-center pt-1">
                <span className="text-pencil/70">Pôle :</span>
                <span
                  style={{ borderRadius: SKETCH_RADIUS.wobblyPill }}
                  className="bg-postit border-2 border-pencil px-3 py-0.5 text-base font-bold"
                >
                  {memberCard?.pole || pole}
                </span>
              </div>
            </div>

            {/* Statut de la cotisation sur la carte */}
            <div className="mt-6 pt-4 border-t-[3px] border-pencil flex items-center justify-between">
              {memberCard?.isPaidDeclared ? (
                <div className="inline-flex items-center gap-2 text-green-700 font-bold text-lg">
                  <ShieldCheck className="w-6 h-6" strokeWidth={2.5} />
                  <span>Cotisation 2 000 F déclarée • Carte Active</span>
                </div>
              ) : (
                <div className="inline-flex items-center gap-2 text-marker font-bold text-base">
                  <Lock className="w-5 h-5" strokeWidth={2.5} />
                  <span>Téléchargement verrouillé (valide le paiement de 2 000 F)</span>
                </div>
              )}
            </div>
          </div>

          {/* Boutons d'action : Télécharger PNG & Envoyer sur WhatsApp */}
          <div className="space-y-3">
            <button
              type="button"
              onClick={handleDownloadCardPNG}
              disabled={!memberCard || !memberCard.isPaidDeclared}
              style={{ borderRadius: SKETCH_RADIUS.wobbly }}
              className={`w-full py-3.5 px-6 text-lg font-bold border-[3px] border-pencil flex items-center justify-center gap-2.5 ${
                memberCard && memberCard.isPaidDeclared
                  ? 'btn-sketch'
                  : 'bg-erased text-pencil/50 cursor-not-allowed'
              }`}
            >
              <Download className="w-5 h-5" strokeWidth={2.5} />
              <span>
                {memberCard && memberCard.isPaidDeclared
                  ? 'Télécharger ma Carte de Membre (PNG)'
                  : 'Coche le paiement (2 000 F) pour télécharger la carte'}
              </span>
            </button>

            <button
              type="button"
              onClick={handleSendWhatsApp}
              disabled={!memberCard}
              className={`w-full py-3.5 px-6 text-lg font-bold flex items-center justify-center gap-2.5 ${
                memberCard
                  ? 'btn-sketch-secondary'
                  : 'bg-erased text-pencil/50 border-[3px] border-pencil cursor-not-allowed'
              }`}
              style={{ borderRadius: SKETCH_RADIUS.wobbly }}
            >
              <Send className="w-5 h-5" strokeWidth={2.5} />
              <span>Envoyer ma candidature sur WhatsApp</span>
            </button>

            <a
              href={CLUB_INFO.whatsappCommunityLink}
              target="_blank"
              rel="noopener noreferrer"
              className="block text-center text-base underline decoration-wavy text-ballpoint hover:text-marker pt-1"
            >
              <Sparkles className="w-4 h-4 inline mr-1" />
              Rejoindre directement le groupe communautaire WhatsApp Otaku ESGIS →
            </a>
          </div>

          {/* Canvas invisible pour générer l'image PNG de la carte */}
          <canvas ref={canvasRef} className="hidden" />
        </div>
      </div>
    </section>
  );
}