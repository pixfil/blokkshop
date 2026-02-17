export const strings = {
  // Navigation
  search: "Rechercher",
  searchPlaceholder: "Rechercher des produits...",
  cart: "Panier",
  myCart: "Mon panier",
  emptyCart: "Votre panier est vide.",
  openCart: "Ouvrir le panier",
  closeCart: "Fermer le panier",

  // Product
  addToCart: "Ajouter au panier",
  outOfStock: "Rupture de stock",
  selectOption: "Veuillez sélectionner une option",
  relatedProducts: "Produits complémentaires",
  ht: "HT",
  ttc: "TTC",

  // Catalog
  noResults: "Aucun produit ne correspond à",
  showingResults: (count: number) =>
    `${count} résultat${count > 1 ? "s" : ""} pour`,
  collections: "Collections",
  sortBy: "Trier par",

  // Cart
  taxes: "Taxes",
  shipping: "Livraison",
  shippingCalculated: "Calculée au paiement",
  total: "Total",
  checkout: "Passer commande",

  // Sort
  relevance: "Pertinence",
  trending: "Tendances",
  latest: "Nouveautés",
  priceLowToHigh: "Prix croissant",
  priceHighToLow: "Prix décroissant",

  // Error
  errorTitle: "Oups !",
  errorMessage: "Un problème est survenu. Veuillez réessayer.",
  tryAgain: "Réessayer",

  // Footer
  allRightsReserved: "Tous droits réservés.",

  // Product details
  description: "Description",
  specifications: "Spécifications",
  delivery: "Livraison",
  inStock: "En stock",
  limitedStock: "Stock limité",
  unavailable: "Indisponible",

  // Blog
  blogTitle: "LES ACTUS",
  blogSubtitle: "Actualités & Conseils",
  blogDescription: "Guides techniques, nouveautés produits et actualités du secteur.",
  blogSearch: "Rechercher un article...",
  blogAllCategories: "Toutes les catégories",
  blogAllDates: "Toutes les dates",
  blogNoResults: "Aucun article ne correspond à vos critères.",
  blogReadMore: "Lire la suite",
  blogRelated: "À lire aussi",
  blogRelatedSubtitle: "Continuer la lecture",
  blogShare: "Partager",
  blogCopyLink: "Copier le lien",
  blogLinkCopied: "Lien copié !",
  blogCategories: "Catégories",
  blogArchives: "Archives",
  blogArticles: (count: number) => `${count} article${count > 1 ? "s" : ""}`,
  blogActiveFilters: "Filtres actifs",
  blogClearFilter: "Supprimer le filtre",

  // Search overlay
  searchPopular: "Recherches populaires",
  searchViewAll: "Voir tous les résultats",
  searchNoResults: "Aucun résultat trouvé",
  searchCategories: "Catégories",
  searchLoading: "Recherche en cours...",

  // Stock
  stockLow: (qty: number) => `Plus que ${qty} en stock !`,
  stockLimited: "Stock limité",

  // Delivery block
  deliveryTitle: "Livraison & Garanties",
  deliveryStandard: "Livraison estimée : 3-5 jours ouvrables",
  deliveryExpress: "Express 24-48h disponible",
  deliveryCertified: "Certifié CE - Normes européennes",
  deliveryDetails: "Détails livraison",

  // Cart notes
  cartNoteAdd: "Ajouter une note",
  cartNotePlaceholder: "Instructions spéciales, remarques...",

  // Accessibility
  previousImage: "Image précédente",
  nextImage: "Image suivante",
  selectImage: "Sélectionner l'image",
  removeItem: "Supprimer l'article",
  increaseQuantity: "Augmenter la quantité",
  decreaseQuantity: "Réduire la quantité",
  openMobileMenu: "Ouvrir le menu",
  closeMobileMenu: "Fermer le menu",
} as const;
