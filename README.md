# Centre Vétérinaire d'Adidogomé (CVA)

Site vitrine du **Centre Vétérinaire d'Adidogomé**, clinique vétérinaire située à Lomé (Boulevard du 30 Août, en face de l'antenne TV7).

## Contenu

- Présentation du centre et localisation Google Maps
- Services : consultations et soins, vaccination et prévention, opérations courantes, autopsie, conseils aux éleveurs et maladies aviaires
- Aperçu de quelques références produits en WebP (Alfaceryl, NexGard, Ornipural, Pantex, Zerokrim)
- Accès direct par appel téléphonique (`tel:`) et WhatsApp avec message pré-rempli

## Stack

- Vue 3 + Vite
- Tailwind CSS v4 (design tokens dans `src/style.css`)
- Lucide Vue Next

## Développement

```bash
npm install
npm run dev
```

## Build de production

```bash
npm run build
npm run preview
```

## Déploiement

Hébergé sur **Vercel** avec réécriture SPA (`vercel.json`), `public/robots.txt`, `public/sitemap.xml` et balises Open Graph (`public/og-image.jpg`).

> En cas de changement de nom de domaine personnalisé, mettre à jour l'URL dans `index.html`, `public/robots.txt` et `public/sitemap.xml`.
