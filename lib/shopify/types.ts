export type Maybe<T> = T | null;

export type PageInfo = {
  hasNextPage: boolean;
  endCursor: string | null;
};

export type Connection<T> = {
  edges: Array<Edge<T>>;
  pageInfo?: PageInfo;
};

export type Edge<T> = {
  node: T;
};

export type Cart = Omit<ShopifyCart, "lines"> & {
  lines: CartItem[];
  note?: string;
};

export type CartProduct = {
  id: string;
  handle: string;
  title: string;
  featuredImage: Image;
};

export type CartItem = {
  id: string | undefined;
  quantity: number;
  cost: {
    totalAmount: Money;
  };
  merchandise: {
    id: string;
    title: string;
    selectedOptions: {
      name: string;
      value: string;
    }[];
    product: CartProduct;
  };
};

export type Collection = ShopifyCollection & {
  path: string;
};

export type Image = {
  url: string;
  altText: string;
  width: number;
  height: number;
};

export type Menu = {
  title: string;
  path: string;
};

export type Money = {
  amount: string;
  currencyCode: string;
};

export type Page = {
  id: string;
  title: string;
  handle: string;
  body: string;
  bodySummary: string;
  seo?: SEO;
  createdAt: string;

};

export type Product = Omit<ShopifyProduct, "variants" | "images" | "media"> & {
  variants: ProductVariant[];
  images: Image[];
  media: MediaItem[];
  metafields: Metafield[];
};

export type ProductOption = {
  id: string;
  name: string;
  values: string[];
};

export type ProductVariant = {
  id: string;
  title: string;
  availableForSale: boolean;
  quantityAvailable?: number;
  selectedOptions: {
    name: string;
    value: string;
  }[];
  price: Money;
};

export type Metafield = {
  namespace: string;
  key: string;
  value: string;
  type: string;
};

export type Article = {
  id: string;
  title: string;
  handle: string;
  content: string;
  contentHtml: string;
  excerpt: string;
  excerptHtml: string;
  image?: Image;
  seo: SEO;
  publishedAt: string;
  category?: string;
  tags?: string[];
};

export const BLOG_CATEGORIES = [
  "Guides techniques",
  "Normes & Certifications",
  "Sécurité",
  "Matériel",
  "Actualités",
] as const;

export type VideoSource = {
  url: string;
  mimeType: string;
  width: number;
  height: number;
};

export type MediaItem = {
  mediaContentType: 'IMAGE' | 'VIDEO' | 'EXTERNAL_VIDEO';
  alt?: string;
  id?: string;
  // Video
  sources?: VideoSource[];
  // ExternalVideo
  host?: string;
  originUrl?: string;
  // Shared
  previewImage?: Image;
  // MediaImage
  image?: Image;
};

export type SEO = {
  title: string;
  description: string;
};

export type ShopifyCart = {
  id: string | undefined;
  checkoutUrl: string;
  note?: string;
  cost: {
    subtotalAmount: Money;
    totalAmount: Money;
    totalTaxAmount: Money;
  };
  lines: Connection<CartItem>;
  totalQuantity: number;
};

export type ShopifyCollection = {
  handle: string;
  title: string;
  description: string;
  image?: Image;
  seo: SEO;

};

export type ShopifyProduct = {
  id: string;
  handle: string;
  availableForSale: boolean;
  title: string;
  description: string;
  descriptionHtml: string;
  options: ProductOption[];
  priceRange: {
    maxVariantPrice: Money;
    minVariantPrice: Money;
  };
  variants: Connection<ProductVariant>;
  featuredImage: Image;
  images: Connection<Image>;
  seo: SEO;
  tags: string[];
  media: Connection<MediaItem>;
  metafields: (Metafield | null)[];
};

export type ShopifyCartOperation = {
  data: {
    cart: ShopifyCart;
  };
  variables: {
    cartId: string;
  };
};

export type ShopifyCreateCartOperation = {
  data: { cartCreate: { cart: ShopifyCart } };
};

export type ShopifyAddToCartOperation = {
  data: {
    cartLinesAdd: {
      cart: ShopifyCart;
    };
  };
  variables: {
    cartId: string;
    lines: {
      merchandiseId: string;
      quantity: number;
    }[];
  };
};

export type ShopifyRemoveFromCartOperation = {
  data: {
    cartLinesRemove: {
      cart: ShopifyCart;
    };
  };
  variables: {
    cartId: string;
    lineIds: string[];
  };
};

export type ShopifyUpdateCartOperation = {
  data: {
    cartLinesUpdate: {
      cart: ShopifyCart;
    };
  };
  variables: {
    cartId: string;
    lines: {
      id: string;
      merchandiseId: string;
      quantity: number;
    }[];
  };
};

export type ShopifyCartNoteUpdateOperation = {
  data: {
    cartNoteUpdate: {
      cart: ShopifyCart;
    };
  };
  variables: {
    cartId: string;
    note: string;
  };
};

export type ShopifyCollectionOperation = {
  data: {
    collection: ShopifyCollection;
  };
  variables: {
    handle: string;
  };
};

export type ShopifyFilterValue = {
  id: string;
  label: string;
  count: number;
  input: string;
};

export type ShopifyFilter = {
  id: string;
  label: string;
  type: string;
  values: ShopifyFilterValue[];
};

export type ShopifyCollectionProductsOperation = {
  data: {
    collection: {
      products: Connection<ShopifyProduct> & {
        filters?: ShopifyFilter[];
      };
    };
  };
  variables: {
    handle: string;
    reverse?: boolean;
    sortKey?: string;
    filters?: Record<string, unknown>[];
  };
};

export type ShopifyCollectionsOperation = {
  data: {
    collections: Connection<ShopifyCollection>;
  };
};

export type ShopifyMenuOperation = {
  data: {
    menu?: {
      items: {
        title: string;
        url: string;
      }[];
    };
  };
  variables: {
    handle: string;
  };
};

export type ShopifyPageOperation = {
  data: { pageByHandle: Page };
  variables: { handle: string };
};

export type ShopifyPagesOperation = {
  data: {
    pages: Connection<Page>;
  };
};

export type ShopifyProductOperation = {
  data: { product: ShopifyProduct };
  variables: {
    handle: string;
  };
};

export type ShopifyProductRecommendationsOperation = {
  data: {
    productRecommendations: ShopifyProduct[];
  };
  variables: {
    productId: string;
  };
};

export type ShopifyProductsOperation = {
  data: {
    products: Connection<ShopifyProduct>;
  };
  variables: {
    query?: string;
    reverse?: boolean;
    sortKey?: string;
    first?: number;
    after?: string;
  };
};

export type PaginatedProducts = {
  products: Product[];
  pageInfo: PageInfo;
};

export type ShopifyArticle = {
  id: string;
  title: string;
  handle: string;
  content: string;
  contentHtml: string;
  excerpt: string;
  excerptHtml: string;
  image?: Image;
  seo: SEO;
  publishedAt: string;

};

export type ShopifyBlogArticlesOperation = {
  data: {
    blog: {
      articles: Connection<ShopifyArticle>;
    };
  };
  variables: {
    handle: string;
    first?: number;
  };
};

export type PredictiveSearchResult = {
  products: {
    id: string;
    handle: string;
    title: string;
    featuredImage?: Image;
    priceRange: {
      minVariantPrice: Money;
    };
  }[];
  collections: {
    id: string;
    handle: string;
    title: string;
    image?: Image;
  }[];
  articles: {
    id: string;
    handle: string;
    title: string;
    image?: Image;
    blog: {
      handle: string;
    };
  }[];
};

export type ShopifyPredictiveSearchOperation = {
  data: {
    predictiveSearch: PredictiveSearchResult;
  };
  variables: {
    query: string;
    limit: number;
    types?: string[];
  };
};

export type ShopifyBlogArticleOperation = {
  data: {
    blog: {
      articleByHandle: ShopifyArticle;
    };
  };
  variables: {
    blogHandle: string;
    articleHandle: string;
  };
};
