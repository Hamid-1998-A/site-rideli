# Notes — Projet rideli.fr (site vitrine)

> Généré le 2026-07-06 à partir du projet `App.ridely` (l'app produit, déployée sur **pro.rideli.fr**).
> Objectif : nouveau projet séparé pour la landing page publique **rideli.fr**.
> Ce dossier `site.rideli` a été créé à l'intérieur de `App.ridely` uniquement pour rassembler les assets
> avant d'être déplacé/coupé vers son propre repo — aucun fichier du projet actuel n'a été modifié.

---

## Contexte produit

**Rideli** = solution pour chauffeurs VTC / taxi / taxi moto indépendants :
- Le chauffeur a une page personnalisée + un QR code (sur une plaque physique posée dans le véhicule).
- Le client scanne, entre sa destination, voit une estimation de prix instantanée, et envoie une réservation (bon de commande) directement au chauffeur.
- **Zéro commission** : contrairement aux plateformes VTC classiques, Rideli ne prélève rien sur les courses.
- Le chauffeur garde le contact client (pas d'intermédiaire), ce qui favorise la fidélisation.

**Cible** : chauffeurs indépendants VTC, taxi, taxi moto.

**Séparation des deux sites** :
- `pro.rideli.fr` = l'app produit (dashboard chauffeur, gestion commandes, boutique plaque NFC/QR, admin) → projet `App.ridely`
- `rideli.fr` = la landing page vitrine grand public (nouveau projet, à créer)

---

## Meta / SEO (repris de `index.html` du projet actuel)

```html
<title>Rideli</title>
<meta name="description" content="Rideli permet aux chauffeurs VTC et taxi de partager instantanément une estimation de trajet via QR code." />
<meta property="og:title" content="Rideli — Estimation de trajet instantanée" />
<meta property="og:description" content="Tes tarifs. Tes clients. Zéro commission." />
<meta name="theme-color" content="#0B3B83" />
```

Police additionnelle chargée dans le `index.html` actuel (en plus de Montserrat/Open Sans) : **Inter** (Google Fonts, 300–900).

---

## Contenu / copywriting de la landing actuelle (`src/pages/Landing.tsx`)

Ce texte peut servir de base ou d'inspiration directe pour la nouvelle landing rideli.fr.

### Hero
- Badge : `0% DE COMMISSION`
- Titre : **"Tes clients, Tes _tarifs._"** (le mot "tarifs." en italique serif)
- Mots défilants (slot machine) après "1 " : **Scan / Réservation / Client fidèle**
- Tags services : Aéroport · Gare · Trajets pro · Mise à disposition
- Description : *"Les clients réservent directement sur ta page personnalisée, sans intermédiaire."*
- CTA principal : **"Commencer maintenant"** → boutique
- CTA secondaire : **"Se connecter"**
- Sous-texte CTA : *"Configuration en 5 min · Sans application"*
- Preuve sociale : avatars + 5 étoiles + *"La solution plébiscitée par les chauffeurs indépendants"*
- Image hero : `assets/landing/hero-image.png`

### Section "Tout reste dans ta poche" (3 arguments clés)
1. **0 % de commission** — *"Ce que le client paie, tu le gardes. Pas de plateforme qui prélève, pas de surprise en fin de mois. 100 % pour toi, à chaque course."*
2. **Tes clients reviennent directement** — *"Ta plaque devient ta carte de visite permanente. Le client qui t'a aimé te retrouve en un scan, sans appli, sans intermédiaire, sans commission."*
3. **Bon de commande instantané** — *"Ton client scanne, entre son trajet, voit le prix et envoie sa réservation en moins de 30 secondes. Tu reçois un bon de commande complet. Prêt à confirmer."*

### Section "Ton business en 3 étapes" (fond bleu foncé `#003366`)
Sous-titre : *"5 minutes pour configurer. 0 € pour commencer."*
1. **Configure ta page** — Tarifs au km, à la minute, forfait de base. Photo, véhicule, langues parlées.
2. **Pose ton QR code** — Fixe la plaque sur le dossier du siège passager, imprime-la, affiche-la où tu veux.
3. **Récupère tes clients** — Ils scannent, estiment, réservent. Et gardent ton lien pour la prochaine course.

### Section "Tout ce qu'il te faut, rien de plus" (fonctionnalités)
- Estimation instantanée
- Appel et WhatsApp directs
- QR code unique
- Tarifs transparents
- Stats en temps réel
- Multi-langues

### CTA final (fond bleu foncé)
Titre : **"Reprends le contrôle de ta clientèle"**
Texte : *"Rejoins les chauffeurs qui fidélisent leurs clients et augmentent leurs revenus sans commission, sans engagement."*
Bouton : **"Commander ma plaque"**
Badges : Indépendant · Sans commission · Sans engagement

### Footer
Liens légaux existants à reproduire/lier vers pro.rideli.fr (ou dupliquer si besoin) :
Confidentialité · CGU · Mentions légales · CGV · Centre d'aide · Service client

---

## Assets copiés dans ce dossier

```
site.rideli/
├── NOTES.md                     ← ce fichier
├── DESIGN_SYSTEM.md              ← palette, typo, composants (résumé)
├── DESIGN_RULES_SOURCE.md        ← copie intégrale du DESIGN_RULES.md original
└── assets/
    ├── logo/
    │   ├── logo.png                        ← logo principal (carré/icône)
    │   ├── logo-long2.png                  ← logo long (utilisé dans navbar/footer)
    │   ├── icon-rideli.png                 ← favicon/icône app
    │   ├── apple-touch-icon-rideli.png
    │   ├── apple-touch-icon.png
    │   └── favicon.png
    ├── landing/
    │   ├── hero-image.png                  ← image principale du hero (dashboard app)
    │   ├── carte_plus_web_app_2.png        ← visuel plaque + app
    │   ├── Page Vitrine fonctionnalité.png ← visuel fonctionnalités
    │   ├── 15f346b2-c877-4098-9eae-0c9372b1f049.png  ← visuel carrousel
    │   ├── Plaque Rideli V3 Fonctionnement (1).png   ← visuel fonctionnement plaque
    │   ├── Plaque Rideli V3 Fonctionnement (2).png
    │   └── Utilisation plaque rideli.png             ← visuel usage plaque
    └── partenaires/
        ├── logo partenaire (1).png
        ├── logo partenaire (2).png
        ├── logo partenaire (3).png
        └── logo partenaire (4).png         ← logos partenaires (section réassurance)
```

---

## Stack technique du projet actuel (à titre indicatif, pas forcément à reprendre)

- React + TypeScript + Vite
- Tailwind CSS (config personnalisée : voir `DESIGN_SYSTEM.md`)
- React Router DOM
- Lucide React (icônes)
- Nom du package : `ridely`

---

## Liens utiles à prévoir sur la nouvelle landing rideli.fr

- Lien vers l'app / connexion → `pro.rideli.fr/auth`
- Lien vers la boutique (achat plaque) → `pro.rideli.fr/shop`
- Pages légales (à héberger sur rideli.fr directement ou à lier vers pro.rideli.fr — à décider) :

| Page | URL (pro.rideli.fr) |
|------|---------------------|
| Politique de confidentialité | `https://pro.rideli.fr/privacy` |
| CGU | `https://pro.rideli.fr/cgu` |
| CGV | `https://pro.rideli.fr/cgv` |
| Mentions légales | `https://pro.rideli.fr/mentions-legales` |
| Politique de retour / expédition | `https://pro.rideli.fr/retours-expedition` |
| Centre d'aide | `https://pro.rideli.fr/aide` |
| Service client / support | `https://pro.rideli.fr/support` |
| Suivi de commande | `https://pro.rideli.fr/suivi` |

---

## Prochaines étapes suggérées (une fois le dossier déplacé)

1. Initialiser le nouveau projet (Vite + React + Tailwind, ou autre stack selon préférence)
2. Copier `DESIGN_SYSTEM.md` → configurer `tailwind.config.js` avec les tokens `brand` / `eco`
3. Réutiliser ou adapter le copywriting ci-dessus pour la landing
4. Intégrer les assets du dossier `assets/`
5. Définir si les pages légales sont dupliquées ou simplement liées vers pro.rideli.fr
