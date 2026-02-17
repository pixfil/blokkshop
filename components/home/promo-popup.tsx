'use client';

import { Dialog, Transition } from '@headlessui/react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { Fragment, useCallback, useEffect, useState } from 'react';

const STORAGE_KEY = 'rigging-shop-promo-dismissed';

export function PromoPopup() {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (localStorage.getItem(STORAGE_KEY)) return;

    const timer = setTimeout(() => setIsOpen(true), 8000);
    return () => clearTimeout(timer);
  }, []);

  const dismiss = useCallback(() => {
    setIsOpen(false);
    localStorage.setItem(STORAGE_KEY, '1');
  }, []);

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      // Static form — no backend for now
      setSubmitted(true);
      setTimeout(dismiss, 2000);
    },
    [dismiss],
  );

  return (
    <Transition show={isOpen} as={Fragment}>
      <Dialog onClose={dismiss} className="relative z-50">
        <Transition.Child
          as={Fragment}
          enter="ease-out duration-300"
          enterFrom="opacity-0"
          enterTo="opacity-100"
          leave="ease-in duration-200"
          leaveFrom="opacity-100"
          leaveTo="opacity-0"
        >
          <div className="fixed inset-0 bg-black/50" aria-hidden="true" />
        </Transition.Child>

        <div className="fixed inset-0 flex items-center justify-center p-4">
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0 scale-95"
            enterTo="opacity-100 scale-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100 scale-100"
            leaveTo="opacity-0 scale-95"
          >
            <Dialog.Panel className="relative mx-auto w-full max-w-md overflow-hidden bg-dark-900 p-8 text-center shadow-xl">
              <button
                onClick={dismiss}
                className="absolute right-3 top-3 cursor-pointer p-1 text-dark-400 transition-colors hover:text-white"
                aria-label="Fermer"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>

              <div className="mb-4 inline-block bg-yellow-electric px-3 py-1 text-sm font-bold uppercase tracking-wider text-dark-900">
                Offre exclusive
              </div>

              <Dialog.Title className="font-heading text-3xl font-bold text-white">
                -10% sur votre 1<sup>re</sup> commande
              </Dialog.Title>

              <p className="mt-3 text-sm text-dark-300">
                Inscrivez-vous à notre newsletter et recevez un code promo de
                bienvenue.
              </p>

              {submitted ? (
                <p className="mt-6 font-bold text-yellow-electric">
                  Merci ! Vérifiez votre boîte mail.
                </p>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6">
                  <div className="flex gap-2">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="votre@email.com"
                      className="flex-1 border border-dark-600 bg-dark-800 px-4 py-3 text-sm text-white placeholder:text-dark-500 focus:border-yellow-electric focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="cursor-pointer bg-yellow-electric px-6 py-3 text-sm font-bold uppercase tracking-wide text-dark-900 transition-colors hover:bg-yellow-400"
                    >
                      S&apos;inscrire
                    </button>
                  </div>
                  <p className="mt-3 text-xs text-dark-500">
                    Pas de spam, désinscription en un clic.
                  </p>
                </form>
              )}
            </Dialog.Panel>
          </Transition.Child>
        </div>
      </Dialog>
    </Transition>
  );
}
