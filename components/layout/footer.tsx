import Link from 'next/link';
import FooterMenu from 'components/layout/footer-menu';
import { FooterDrawers } from 'components/layout/footer-drawers';
import { getMenu } from 'lib/shopify';
import { Suspense } from 'react';

const { COMPANY_NAME, SITE_NAME } = process.env;

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const copyrightDate = 2023 + (currentYear > 2023 ? `-${currentYear}` : '');
  const skeleton = 'w-full h-6 animate-pulse rounded-sm bg-dark-700';
  const menu = await getMenu('next-js-frontend-footer-menu');
  const copyrightName = COMPANY_NAME || SITE_NAME || '';

  return (
    <footer className="bg-dark-900 text-dark-300">
      <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
        <div className="grid gap-12 md:grid-cols-4">
          {/* Brand */}
          <div className="md:col-span-1">
            <Link className="flex items-center gap-2" href="/">
              <span className="font-heading text-2xl font-bold tracking-tight text-white">
                RIGGING
                <span className="text-yellow-electric">SHOP</span>
              </span>
            </Link>
            <p className="mt-4 text-sm leading-relaxed">
              Matériel de rigging professionnel pour le spectacle et
              l&apos;événementiel.
            </p>
          </div>

          {/* Menu */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Catalogue
            </h3>
            <Suspense
              fallback={
                <div className="flex h-[188px] w-[200px] flex-col gap-2">
                  <div className={skeleton} />
                  <div className={skeleton} />
                  <div className={skeleton} />
                  <div className={skeleton} />
                </div>
              }
            >
              <FooterMenu menu={menu} />
            </Suspense>
          </div>

          {/* Informations */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Informations
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link
                  href="/about"
                  className="transition-colors hover:text-yellow-electric"
                >
                  À propos
                </Link>
              </li>
              <li>
                <Link
                  href="/livraison"
                  className="transition-colors hover:text-yellow-electric"
                >
                  Livraison & Retours
                </Link>
              </li>
              <li>
                <Link
                  href="/faq"
                  className="transition-colors hover:text-yellow-electric"
                >
                  FAQ
                </Link>
              </li>
              <li>
                <Link
                  href="/certifications"
                  className="transition-colors hover:text-yellow-electric"
                >
                  Garanties & Certifications
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact + Drawers */}
          <div>
            <h3 className="mb-4 font-heading text-sm font-bold uppercase tracking-wider text-white">
              Contact
            </h3>
            <ul className="space-y-3 text-sm">
              <li>contact@riggingshop.fr</li>
              <li>+33 1 23 45 67 89</li>
              <li className="pt-2">
                <Link
                  href="/contact"
                  className="inline-flex border border-dark-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:border-yellow-electric hover:text-yellow-electric"
                >
                  Nous écrire
                </Link>
              </li>
            </ul>
            {/* Drawer triggers */}
            <FooterDrawers />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-dark-700">
        <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-2 px-6 py-6 text-xs md:flex-row md:justify-between">
          <p>
            &copy; {copyrightDate} {copyrightName}
            {copyrightName.length && !copyrightName.endsWith('.') ? '.' : ''}{' '}
            Tous droits réservés.
          </p>
          <div className="flex items-center gap-4">
            <Link
              href="/legal/mentions-legales"
              className="hover:text-yellow-electric"
            >
              Mentions légales
            </Link>
            <Link href="/legal/cgv" className="hover:text-yellow-electric">
              CGV
            </Link>
            <Link
              href="/legal/politique-confidentialite"
              className="hover:text-yellow-electric"
            >
              Confidentialité
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
