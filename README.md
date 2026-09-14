# Otaku ESGIS Hub - Portail Communautaire & Recrutement

Portail web officiel du **Club Otaku ESGIS (Cotonou, Bénin)** conçu avec une direction artistique **Carnet de Croquis / Manga Sketchbook** 

##  Fonctionnalités Principales

- **Présentation interactive des 3 Pôles du Club** : *Cosplay & Création*, *Gaming & Tournois E-Sport*, et *Culture Manga / Anime & Projections* (horaires, responsables, activités et orientation directe).
- **Planning des Événements & Réservations** : Filtrage dynamique par pôle, compteur de places en direct et bouton *« Je participe »* persisté dans le `localStorage`.
- **Mini-Quiz Interactif (« Quel type d'Otaku ESGIS es-tu ? »)** : 5 questions rapides avec calcul de profil personnalisé, attribution de badge et pré-sélection automatique du pôle recommandé.
- **Adhésion, Paiement & Carte de Membre Virtuelle (PNG)** :
  - Formulaire complet (Nom, École ESGIS ou externe, Filière/Niveau L1-M2, Pôle, Pseudo).
  - Procédure de cotisation annuelle (**2 000 FCFA** via Mobile Money au `+2290191322550`) avec copie rapide du numéro et saisie de référence.
  - Génération et téléchargement haute qualité (Canvas HTML5 → PNG) de la **Carte de Membre Officielle** une fois la cotisation validée, + envoi pré-rempli sur WhatsApp.

##  Architecture du Projet

```text
src/
├── config/
│   └── theme.js                # Tokens de rayons organiques (wobbly, wobblyMd, wobblyCard)
├── data/
│   └── clubData.js             # Données des pôles, agenda, questions quiz et paramètres club
├── hooks/
│   └── useLocalStorage.js      # Hook générique de persistance locale autonome
├── components/
│   ├── Navbar.jsx              # Navigation responsive & accès direct au groupe WhatsApp
│   ├── Hero.jsx                # Bannière sketchbook, annotations SVG et statistiques
│   ├── PolesSection.jsx        # Cartes post-it / punaises des 3 pôles du club
│   ├── EventsSection.jsx       # Agenda filtrable et gestion des inscriptions
│   ├── QuizSection.jsx         # Moteur de quiz à 5 étapes et calcul de profil
│   ├── MembershipSection.jsx   # Pré-inscription, cotisation, rendu Canvas PNG & tunnel WhatsApp
│   └── Footer.jsx              # Pied de page carnet et contacts du bureau
└── App.jsx                     # Orchestration des états partagés entre sections
### Responsive Mobile
- Ajustement des marges et ombres hard-offset sur petits écrans.
