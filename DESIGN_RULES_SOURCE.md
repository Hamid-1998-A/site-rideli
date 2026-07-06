# Règles de design — Rideli Pro

> Source de référence : `src/pages/Auth.tsx` + `src/index.css` + `tailwind.config.js`

---

## Palette de couleurs

| Rôle | Valeur | Usage |
|------|--------|-------|
| Primaire | `#003366` | Boutons principaux, liens, focus |
| Primaire hover | `#002952` | Survol boutons |
| Primaire dark | `#002244` | Accents foncés |
| Primaire light | `#E6ECF5` | Fonds de blocs info/alerte bleue |
| Primaire border | `#D6E0F5` | Bordure de blocs info |
| Icônes sur fond clair | `#0B3B83` | Icônes et titres sur fond `#EEF2FA` |
| Vert éco | `#4CAF50` | Actions écoresponsables |
| Vert éco hover | `#43A047` | Survol bouton vert |
| Texte principal | `#333333` | Corps de texte |
| Fond page | `#F9FAFB` (`gray-50`) | Arrière-plan général |
| Fond carte | `#FFFFFF` | Cartes, inputs focus |
| Fond input | `#F9FAFB` (`gray-50`) | Champ de saisie au repos |
| Erreur fond | `#FEF2F2` (`red-50`) | Bloc d'erreur |
| Erreur texte | `#B91C1C` (`red-700`) | Texte d'erreur |

---

## Typographie

| Élément | Police | Graisse | Classe Tailwind | Notes |
|---------|--------|---------|-----------------|-------|
| Titres h1–h6, grands titres | **Montserrat** | 700–900 | `font-heading` | `line-height: 1.2`, `letter-spacing: 0.5px` |
| Corps, labels, boutons, paragraphes | **Open Sans** | 400 / 600 | `font-sans` (défaut) | `line-height: 1.5` |
| Taille base | `0.9rem` (inputs), `0.875rem` (labels) | — | — | |
| Titre de page | `text-2xl font-black font-heading` | 900 | `font-heading` | Ex: "Bon retour 👋" |
| Sous-titre | `text-sm text-gray-500 font-sans` | 400 | `font-sans` | Description sous le titre |

**Règle d'application :**
- Tous les `h1`, `h2`, `h3` et textes d'accroche → **ajouter la classe `font-heading`**
- Tous les `p`, `span`, `label`, boutons → **`font-sans`** (appliqué par défaut via Tailwind config)
- Ne jamais utiliser `style={{ fontFamily: ... }}` — utiliser uniquement les classes Tailwind

Import Google Fonts (déjà dans `src/index.css`, ne pas dupliquer) :
```css
@import url('https://fonts.googleapis.com/css2?family=Montserrat:wght@700&family=Open+Sans:wght@400;600&display=swap');
```

Couleur de fond de référence (page de connexion) :
```
bg-gray-50  →  #F9FAFB  →  fond page, hero, sections alternées
bg-white    →  #FFFFFF   →  cartes, sections de contraste, navbar, footer
```

---

## Composants

### Carte `.card`
```css
background: white;
border: 1px solid #F3F4F6; /* gray-100 */
border-radius: 12px;
box-shadow: 0 1px 2px rgba(0,0,0,0.05); /* shadow-sm */
```
- Padding standard : `p-8` (formulaire principal) / `p-5` (blocs secondaires)

### Champ de saisie `.input-field`
```css
width: 100%;
padding: 12px 16px;
border: 1px solid #E5E7EB; /* gray-200 */
border-radius: 8px;
background: #F9FAFB;
font-family: Open Sans;
font-size: 0.9rem;
transition: all 0.3s ease;
```
État focus :
```css
border-color: #003366;
box-shadow: 0 0 0 2px rgba(0, 51, 102, 0.15);
background: #FFFFFF;
```

### Label `.label`
```css
display: block;
font-family: Open Sans;
font-weight: 600;
font-size: 0.875rem;
color: #333333;
margin-bottom: 6px;
```

### Bouton principal `.btn-primary` / `.btn-accent`
```css
padding: 12px 24px;
background: #003366;
color: white;
border-radius: 4px;
font-family: Open Sans;
font-weight: 600;
transition: all 0.3s ease;
```
Hover :
```css
background: #002952;
box-shadow: 0 4px 14px rgba(0, 51, 102, 0.35);
```
Active : `scale(0.95)`  
Disabled : `opacity: 0.5`, curseur interdit

### Bouton ghost `.btn-ghost`
```css
border: 2px solid #D1D5DB;
color: #333333;
border-radius: 4px;
transition: all 0.3s ease;
```
Hover : `border-color: #003366`, `color: #003366`, fond `rgba(0,51,102,0.04)`

### Bouton vert `.btn-eco`
```css
background: #4CAF50;
color: white;
border-radius: 4px;
```
Hover : `background: #43A047`, shadow vert

### Bloc info (invitation / alerte)
```css
background: #EEF2FA;
border: 1px solid #D6E0F5;
border-radius: 12px; /* .card */
padding: 20px;
```
- Icône dans un carré blanc `w-8 h-8 rounded-lg` avec `text-[#0B3B83]`
- Titre `font-semibold text-[#0B3B83]`
- Texte `text-gray-600 text-sm leading-relaxed`

### Bloc d'erreur
```css
background: #FEF2F2;
color: #B91C1C;
border-radius: 12px;
padding: 12px 16px;
font-size: 0.875rem;
```
- Icône `AlertCircle` (Lucide) `size={16}` alignée en haut

---

## Mise en page

- **Fond de page** : `bg-gray-50 min-h-screen flex flex-col`
- **Barre de navigation** : `bg-white border-b border-gray-100 h-16 px-4 flex items-center`
- **Centrage du formulaire** : `flex-1 flex items-center justify-center px-4 py-12`
- **Largeur max du formulaire** : `max-w-md w-full`
- **Espacement entre les champs** : `space-y-5`
- **Espacement bouton de soumission** : `py-3.5 text-base w-full`

---

## Icônes

- Bibliothèque : **Lucide React**
- Taille standard dans les champs : `size={18}`
- Taille dans les blocs info/erreur : `size={15–16}`
- Couleur par défaut : `text-gray-400`, hover `text-gray-600`
- Couleur sur fond bleu clair : `text-[#0B3B83]`

---

## Transitions & interactions

- Toutes les transitions : `all 0.3s ease`
- Appui bouton : `active:scale-95`
- Scroll page : `scroll-behavior: smooth`
- `-webkit-tap-highlight-color: transparent` sur tous les éléments

---

## Tokens Tailwind personnalisés

```js
// tailwind.config.js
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
  }
}
fontFamily: {
  sans:    ['"Open Sans"', 'system-ui', 'sans-serif'],
  heading: ['Montserrat', 'sans-serif'],
}
```
