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
