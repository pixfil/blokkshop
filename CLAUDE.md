# Blokk Shop - Project Guide

## Origine
Fork de **Rigging Shop** (`C:\PROJET AI SSD\riggingshop`) — même base Next.js/Shopify Commerce, rebrandé pour **blokk.shop** (équipement escalade, travail en hauteur, EPI, ~454 produits). Le fork a été réalisé en février 2026.

## Stack
- **Framework** : Next.js 15.6, React 19, TypeScript
- **CSS** : Tailwind CSS 4 avec `@theme` tokens dans `app/globals.css`
- **API** : Shopify Storefront API (GraphQL), version 2024-10
- **Polices** : Inter + Space Grotesk + JetBrains Mono (next/font/google)
- **Package manager** : pnpm
- **Dev server** : `pnpm dev --port 3007`

## Thème visuel
| Token | Valeur | Usage |
|---|---|---|
| `--color-accent` | `#95C43F` (vert lime) | Couleur principale |
| `--color-accent-hover` | `#7DA832` | Hover des boutons/liens |
| `--color-accent-light` | `#D4E8B0` | Fonds légers |
| `--color-dark-900` | `#2A2A2A` (charbon) | Header, footer, textes sombres |

> **Pas de dark mode** — tout est en mode clair fixe.

## Différences avec Rigging Shop
| Aspect | Rigging Shop | Blokk Shop |
|---|---|---|
| Couleur accent | `#FDE905` (jaune) | `#95C43F` (vert) |
| Dark principal | `#1A1A1A` | `#2A2A2A` |
| Token CSS | `yellow-electric` | `accent` |
| Domaine | riggingshop.fr | blokk.shop |
| Email contact | contact@riggingshop.fr | contact@blokk.shop |
| Secteur | Rigging/levage/spectacle | Escalade/EPI/travail en hauteur |
| Marques | Élingues, manilles, palans | Petzl, Kong, Camp, Beal |
| Catégories | Rigging, Levage, Scène | Baudriers, Cordes, Casques |
| Metafields | poids, **cmu**, materiau... | poids, materiau, **marque**, **norme**... |

## Architecture clés

### Fichiers importants
- `app/globals.css` — Tokens @theme (couleurs, fonts, border-radius)
- `lib/constants/strings.fr.ts` — Strings UI en français
- `lib/shopify/fragments/product.ts` — Fragment GraphQL produit avec metafields
- `lib/shopify/types.ts` — Types TS (inclut `PaginatedProducts`, `PageInfo`)
- `lib/shopify/index.ts` — Fonctions Shopify (`getProducts`, `getProductsPaginated`)
- `lib/actions/products.ts` — Server action `loadMoreProducts`
- `lib/utils/seo.ts` — JSON-LD helpers ("Blokk Shop")
- `components/catalogue/sidebar.tsx` — Sidebar avec filtres marque, prix, disponibilité, options
- `components/catalogue/brand-filter.tsx` — Filtre par marque (checkbox, param `?brand=`)
- `components/catalogue/price-filter.tsx` — Filtre par prix (double slider, params `?priceMin=&priceMax=`)
- `components/catalogue/load-more-button.tsx` — Pagination "Charger plus"

### Metafields produit (fragment GraphQL)
`poids`, `materiau`, `certification`, `longueur`, `diametre`, `reference_fabricant`, `marque`, `norme`

### Filtrage catalogue
- **Marque** : extrait du metafield `marque`, param URL `?brand=Petzl,Kong`
- **Prix** : double slider min/max, params URL `?priceMin=50&priceMax=200`
- **Disponibilité** : toggle `?availability=in-stock`
- **Options dynamiques** : couleur, taille etc. depuis les options Shopify
- **Pagination cursor-based** : `getProductsPaginated()` avec `after` cursor + `pageInfo`

### Images hero
Les images référencées sont `public/images/hero/fond-escalade-01.jpg`, `02.jpg`, `03.jpg` — **à fournir manuellement**.

## TODO
- [ ] Ajouter les images hero escalade dans `public/images/hero/`
- [ ] Créer `.env.local` avec `SHOPIFY_STORE_DOMAIN` et `SHOPIFY_STOREFRONT_ACCESS_TOKEN`
- [ ] Configurer les metafields dans Shopify Admin (marque, norme, poids, materiau, certification, longueur, diametre)
- [ ] Importer les produits WooCommerce → Shopify
- [ ] Créer les collections Shopify (Baudriers, Casques, Cordes, Mousquetons, etc.)
- [ ] Créer le repo GitHub et push initial
- [ ] Configurer Vercel pour le déploiement
