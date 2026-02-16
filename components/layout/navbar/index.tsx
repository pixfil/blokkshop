import { getCollections, getMenu, getProducts } from "lib/shopify";
import { HeaderClient } from "components/layout/header/header-client";

export async function Navbar() {
  const [menu, collections, products] = await Promise.all([
    getMenu("next-js-frontend-header-menu"),
    getCollections(),
    getProducts({ sortKey: "BEST_SELLING", reverse: false }).catch(() => []),
  ]);

  const accountUrl = process.env.SHOPIFY_STORE_DOMAIN
    ? `https://${process.env.SHOPIFY_STORE_DOMAIN}/account`
    : "/account";

  return (
    <HeaderClient
      menu={menu}
      collections={collections}
      accountUrl={accountUrl}
      products={products}
    />
  );
}
