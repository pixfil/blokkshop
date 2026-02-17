import { CartProvider } from "components/cart/cart-context";
import { PromoPopup } from "components/home/promo-popup";
import { Navbar } from "components/layout/navbar";
import { HeaderSpacer } from "components/layout/header/header-spacer";
import { Inter, Space_Grotesk, JetBrains_Mono } from "next/font/google";
import { getCart } from "lib/shopify";
import { ReactNode, Suspense } from "react";
import { Toaster } from "sonner";
import { organizationJsonLd, websiteJsonLd } from "lib/utils/seo";
import "./globals.css";
import { baseUrl } from "lib/utils";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-space-grotesk",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const { SITE_NAME } = process.env;

export const metadata = {
  metadataBase: new URL(baseUrl),
  title: {
    default: SITE_NAME!,
    template: `%s | ${SITE_NAME}`,
  },
  description:
    "Matériel de rigging professionnel pour le spectacle et l'événementiel. Élingues, manilles, moteurs de levage et accessoires certifiés.",
  robots: {
    follow: true,
    index: true,
  },
};

export default async function RootLayout({
  children,
}: {
  children: ReactNode;
}) {
  const cart = getCart();

  return (
    <html
      lang="fr"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable}`}
    >
      <body className="font-sans antialiased bg-neutral-50 text-black selection:bg-yellow-electric/30">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify([organizationJsonLd(), websiteJsonLd()]),
          }}
        />
        <CartProvider cartPromise={cart}>
          <Navbar />
          <Suspense>
            <HeaderSpacer />
          </Suspense>
          <main>
            {children}
            <Toaster position="top-right" closeButton={false} />
            <PromoPopup />
          </main>
        </CartProvider>
      </body>
    </html>
  );
}
