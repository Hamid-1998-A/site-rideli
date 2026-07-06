# Design System — Rideli (site vitrine rideli.fr)

> Extrait du projet `App.ridely` (pro.rideli.fr) le 2026-07-06.
> Source de vérité complète : `DESIGN_RULES_SOURCE.md` (copie de `DESIGN_RULES.md`) dans ce dossier.
> Ce fichier ajoute les couleurs/usages réellement observés sur la page `Landing.tsx` (page vitrine actuelle),
> en plus de la palette officielle définie sur `Auth.tsx`.

---

## Palette de couleurs

### Couleurs officielles (tailwind.config.js)

| Nom | Valeur | Usage |
|-----|--------|-------|
| `brand` (primaire) | `#003366` | Boutons principaux, titres accentués, fonds de sections foncées |
| `brand-600` | `#002952` | Hover boutons primaires |
| `brand-700` | `#002244` | Accents foncés |
| `brand-50` | `#E6ECF5` | Fonds de blocs info/alerte bleue |
| `brand-100` | `#C2D0E8` | Bordures / textes clairs sur fond bleu foncé |
| `brand-200` | `#8FADD4` | Variante intermédiaire |
| `eco` (vert) | `#4CAF50` | Actions écoresponsables |
| `eco-dark` | `#43A047` | Hover vert |
| `eco-light` | `#E8F5E9` | Fond vert clair |

### Couleurs additionnelles vues sur la landing actuelle

| Valeur | Usage |
|--------|-------|
| `#F2F6FF` | Fond de la section Hero (bleu très clair) |
| `#EEF2FA` | Fond des icônes dans les cartes (feature cards) |
| `#0B3B83` | Couleur des icônes sur fond `#EEF2FA` |
| `#ADBFEB` | Texte clair sur fond bleu foncé (`#003366`) |
| `#003366` | Fond des sections "3 étapes" et "CTA final" |
| gris `#333333` | Texte principal / corps |
| `#F9FAFB` (gray-50) | Fond général des pages |
| `#FFFFFF` | Cartes, navbar, footer |
| orange `orange-400` | Accent ponctuel (badges, tags "Taxi", étoiles avis) |
| vert `green-500` | Badge "VTC" |
| bleu `blue-500` | Badge "Taxi Moto" |

---

## Typographie

- **Titres (h1–h6)** → police **Montserrant**, graisse 700–900, classe Tailwind `font-heading`
- **Corps / boutons / labels** → police **Open Sans**, 400/600, classe Tailwind `font-sans` (défaut)
- Import Google Fonts :
```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');
```
- Détail stylistique observé sur le hero : le mot final d'accroche ("tarifs.") est en italique `Georgia, serif` bold — un effet de style ponctuel, pas une règle générale.
- Ne jamais utiliser `style={{ fontFamily: ... }}` sauf exception de style ponctuelle assumée (comme ci-dessus) — préférer les classes Tailwind.

> Note : le `index.html` racine du projet pro.rideli.fr charge la police **Inter** (Google Fonts) en plus, mais elle n'est pas utilisée dans les composants vus — Montserrat/Open Sans restent la référence.

---

## Composants clés (voir DESIGN_RULES_SOURCE.md pour le détail complet)

- **Carte `.card`** : fond blanc, bordure `#F3F4F6`, `border-radius: 12px`, `shadow-sm`
- **Bouton primaire `.btn-primary` / `.btn-accent`** : fond `#003366`, texte blanc, hover `#002952`
- **Bouton ghost `.btn-ghost`** : bordure `#D1D5DB`, hover bordure/texte `#003366`
- **Bouton vert `.btn-eco`** : fond `#4CAF50`, hover `#43A047`
- **Bloc info** : fond `#EEF2FA`, bordure `#D6E0F5`, icône carrée blanche
- **Badges/pills** (vus sur la landing) : fond blanc, bordure `gray-100`/`gray-200`, `rounded-full`, petit point de couleur + label

## Icônes

- Bibliothèque : **Lucide React**
- Taille standard : `18–26px` selon contexte (petits badges 13px, icônes de cartes 22–28px)

## Transitions

- `all 0.3s ease` partout
- `active:scale-95` sur les boutons au clic

---

## Tokens Tailwind à reprendre tels quels

```js
// tailwind.config.js
theme: {
  extend: {
    fontFamily: {
      sans: ['"Open Sans"', 'system-ui', 'sans-serif'],
      heading: ['Montserrat', 'sans-serif'],
    },
    colors: {
      brand: {
        50:  '#E6ECF5',
        100: '#C2D0E8',
        200: '#8FADD4',
        DEFAULT: '#003366',
        600: '#002952',
        700: '#002244',
      },
      eco: {
        DEFAULT: '#4CAF50',
        dark:    '#43A047',
        light:   '#E8F5E9',
      },
    },
  },
}
```
