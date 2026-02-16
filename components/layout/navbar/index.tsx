import { getCollections, getMenu } from "lib/shopify";
import { HeaderClient } from "components/layout/header/header-client";

export async function Navbar() {
  const [menu, collections] = await Promise.all([
    getMenu("next-js-frontend-header-menu"),
    getCollections(),
  ]);

  return <HeaderClient menu={menu} collections={collections} />;
}
